import { randomUUID } from "node:crypto";
import { HttpError, sessionHash } from "../../security.mjs";

function getInitials(name) {
  const parts = String(name ?? "M").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "M";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const SUBSCRIPTION_PLANS = [
  {
    id: "lite",
    price: 499,
    originalPrice: 999,
    discountPercent: 50,
    tokensPerDay: 100,
    isMostPopular: false,
    features: [
      { key: "pyq_bank", isIncluded: true },
      { key: "ai_revision", isIncluded: true },
      { key: "theory_notes", isIncluded: true },
      { key: "usmle_step1", isIncluded: false },
      { key: "grand_tests", isIncluded: false },
    ],
  },
  {
    id: "ultra",
    price: 999,
    originalPrice: 1999,
    discountPercent: 50,
    tokensPerDay: 200,
    isMostPopular: true,
    features: [
      { key: "pyq_bank", isIncluded: true },
      { key: "ai_revision", isIncluded: true },
      { key: "theory_notes", isIncluded: true },
      { key: "fmge_tests", isIncluded: true },
      { key: "usmle_step1", isIncluded: false },
    ],
  },
  {
    id: "premium",
    price: 1499,
    originalPrice: 2999,
    discountPercent: 50,
    tokensPerDay: 300,
    isMostPopular: false,
    features: [
      { key: "pyq_bank", isIncluded: true },
      { key: "ai_revision", isIncluded: true },
      { key: "theory_notes", isIncluded: true },
      { key: "fmge_tests", isIncluded: true },
      { key: "usmle_step1", isIncluded: true },
      { key: "grand_tests", isIncluded: true },
    ],
  },
];

/**
 * Mobile App API: Communities, Friends, Chats, Profile, Notifications, and Subscriptions service.
 */
export function createMobileSocialAccountService({
  readDatabase,
  writeDatabase,
  subscriptionDetails,
  tokenStatus,
  saveProfileImage,
  realtimeService = null,
}) {
  function requireSessionUser(database, token) {
    if (!token) throw new HttpError(401, "Authentication required.");
    const session = database.sessions?.[sessionHash(token)];
    if (!session || typeof session !== "object" || !Number.isFinite(session.expiresAt) || session.expiresAt <= Date.now()) {
      throw new HttpError(401, "Authentication required.");
    }
    const user = (database.users ?? []).find((entry) => entry.id === session.userId);
    if (!user) throw new HttpError(401, "Authentication required.");
    return user;
  }

  function paginate(items, limit, offset) {
    const safeLimit = Math.min(100, Math.max(1, Number.isFinite(Number(limit)) ? Math.trunc(Number(limit)) : 20));
    const safeOffset = Math.max(0, Number.isFinite(Number(offset)) ? Math.trunc(Number(offset)) : 0);
    return {
      total: items.length,
      limit: safeLimit,
      offset: safeOffset,
      items: items.slice(safeOffset, safeOffset + safeLimit),
    };
  }

  function computeRanks(database, user) {
    const sorted = [...(database.users ?? [])].sort(
      (a, b) => (Number(b.rating ?? 1480) - Number(a.rating ?? 1480)) || String(a.id).localeCompare(String(b.id)),
    );
    const nationalRank = Math.max(1, sorted.findIndex((u) => u.id === user.id) + 1);
    const stateList = sorted.filter((u) => !user.medicalState || u.medicalState === user.medicalState);
    const stateRank = Math.max(1, stateList.findIndex((u) => u.id === user.id) + 1);
    return { nationalRank, stateRank };
  }

  // ---------------- COMMUNITIES ----------------

  function listCommunities({ token, tab = "explore", search = "", limit = 20, offset = 0 }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const q = String(search ?? "").trim().toLowerCase();

    const joinedIds = [];
    const list = (database.communities ?? []).filter((c) => {
      const isMember = Array.isArray(c.memberIds) && c.memberIds.includes(user.id);
      if (isMember) joinedIds.push(c.id);
      if (tab === "joined" && !isMember) return false;
      if (q && !String(c.name ?? "").toLowerCase().includes(q) && !String(c.topic ?? "").toLowerCase().includes(q)) {
        return false;
      }
      return true;
    }).map((c) => ({
      id: c.id,
      title: c.name,
      description: c.description ?? "",
      topic: c.topic ?? "",
      membersCount: String((c.memberIds ?? []).length),
      postsCount: String((c.messages ?? []).length),
      recentJoinedCount: "0",
      isVerified: Boolean(c.isVerified),
      isJoined: Array.isArray(c.memberIds) && c.memberIds.includes(user.id),
    }));

    return {
      joinedCommunityIds: joinedIds,
      ...paginate(list, limit, offset),
    };
  }

  async function createCommunity({ token, payload }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const communities = (latest.communities ??= []);
      const community = {
        id: `comm_${randomUUID().replace(/-/g, "").slice(0, 12)}`,
        name: payload.title.trim(),
        topic: String(payload.topic ?? "General").trim().slice(0, 100),
        description: String(payload.description ?? "").trim().slice(0, 1000),
        adminUserId: user.id,
        memberIds: [user.id],
        messages: [],
        createdAt: new Date().toISOString(),
      };
      communities.unshift(community);
      return {
        id: community.id,
        title: community.name,
        description: community.description,
        topic: community.topic,
        membersCount: "1",
        postsCount: "0",
        isVerified: false,
        isJoined: true,
      };
    });
  }

  async function joinCommunity({ token, communityId }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const community = (latest.communities ?? []).find((c) => c.id === communityId);
      if (!community) throw new HttpError(404, "Community not found.");
      community.memberIds ??= [];
      if (!community.memberIds.includes(user.id)) {
        community.memberIds.push(user.id);
      }
      return {
        communityId: community.id,
        joined: true,
        membersCount: String(community.memberIds.length),
      };
    });
  }

  // ---------------- FRIENDS & DISCOVERY ----------------

  function listFriends({ token, search = "", limit = 20, offset = 0 }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const friendIds = new Set(Array.isArray(user.friendIds) ? user.friendIds : []);
    const q = String(search ?? "").trim().toLowerCase();

    const userMap = new Map((database.users ?? []).map((u) => [u.id, u]));
    const items = [];
    for (const fid of friendIds) {
      const f = userMap.get(fid);
      if (!f) continue;
      const name = f.username ?? f.name;
      if (q && !String(name).toLowerCase().includes(q)) continue;
      items.push({
        id: f.id,
        name,
        initials: getInitials(name),
        college: f.medicalCollege ?? "",
        lastMessage: "",
        lastSeen: f.lastSeenAt ?? "",
        isOnline: false,
      });
    }
    return paginate(items, limit, offset);
  }

  function listFriendRequests({ token }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const userMap = new Map((database.users ?? []).map((u) => [u.id, u]));
    const pending = (database.friendRequests ?? []).filter(
      (r) => r.toUserId === user.id && r.status === "pending",
    );
    const items = pending.map((r) => {
      const sender = userMap.get(r.fromUserId);
      const name = sender?.username ?? sender?.name ?? "Learner";
      return {
        id: r.fromUserId,
        name,
        initials: getInitials(name),
        college: sender?.medicalCollege ?? "",
        requestedAt: r.createdAt ?? null,
      };
    });
    return { count: items.length, items };
  }

  async function respondFriendRequest({ token, requesterId, accept }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const req = (latest.friendRequests ?? []).find(
        (r) => r.fromUserId === requesterId && r.toUserId === user.id && r.status === "pending",
      );
      if (!req) throw new HttpError(404, "Friend request not found.");
      req.status = accept ? "accepted" : "declined";
      req.respondedAt = new Date().toISOString();

      if (accept) {
        user.friendIds = [...new Set([...(user.friendIds ?? []), requesterId])];
        const sender = (latest.users ?? []).find((u) => u.id === requesterId);
        if (sender) {
          sender.friendIds = [...new Set([...(sender.friendIds ?? []), user.id])];
        }
      }
      return { userId: requesterId, status: req.status };
    });
  }

  function searchUsers({ token, q = "", limit = 20, offset = 0 }) {
    const cleanQ = String(q ?? "").trim().toLowerCase();
    if (cleanQ.length < 2) throw new HttpError(400, "q must be at least 2 characters.");

    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const friendSet = new Set(Array.isArray(user.friendIds) ? user.friendIds : []);

    const matches = (database.users ?? [])
      .filter((u) => u.id !== user.id)
      .filter((u) => {
        const name = `${u.username ?? ""} ${u.name ?? ""} ${u.medicalCollege ?? ""}`.toLowerCase();
        return name.includes(cleanQ);
      })
      .map((u) => {
        const name = u.username ?? u.name;
        return {
          id: u.id,
          name,
          initials: getInitials(name),
          college: u.medicalCollege ?? "",
          isFriend: friendSet.has(u.id),
        };
      });

    return paginate(matches, limit, offset);
  }

  async function addFriend({ token, targetUserId }) {
    const cleanId = String(targetUserId ?? "").trim();
    if (!cleanId) throw new HttpError(400, "userId is required.");

    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      if (user.id === cleanId) throw new HttpError(400, "Cannot add yourself.");
      const target = (latest.users ?? []).find((u) => u.id === cleanId);
      if (!target) throw new HttpError(404, "User not found.");

      const requests = (latest.friendRequests ??= []);
      const existing = requests.find(
        (r) => r.fromUserId === user.id && r.toUserId === cleanId && r.status === "pending",
      );
      if (!existing) {
        requests.push({
          id: randomUUID(),
          fromUserId: user.id,
          toUserId: cleanId,
          status: "pending",
          createdAt: new Date().toISOString(),
        });
      }
      return { userId: cleanId, status: "pending" };
    });
  }

  // ---------------- CHATS ----------------

  function listFriendMessages({ token, friendId, limit = 50, offset = 0 }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const msgs = (database.directMessages ?? [])
      .filter((m) => (m.fromUserId === user.id && m.toUserId === friendId) || (m.fromUserId === friendId && m.toUserId === user.id))
      .map((m) => ({
        id: m.id,
        isMe: m.fromUserId === user.id,
        type: m.type ?? "text",
        text: m.text ?? null,
        imageFile: m.fileUrl ?? null,
        fileName: m.fileName ?? null,
        fileSize: m.fileSize ?? null,
        time: m.createdAt,
        status: m.status ?? "sent",
      }));
    return { friendId, ...paginate(msgs, limit, offset) };
  }

  async function sendFriendMessage({ token, friendId, payload }) {
    const { dto, fromUserId } = await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const list = (latest.directMessages ??= []);
      const msg = {
        id: `dm_${randomUUID().replace(/-/g, "")}`,
        fromUserId: user.id,
        toUserId: friendId,
        type: String(payload.type ?? "text").toLowerCase(),
        text: payload.text ? String(payload.text).trim().slice(0, 2000) : null,
        fileUrl: payload.fileUrl ?? (payload.imageBase64 ? `/uploads/chat-${randomUUID().slice(0, 8)}.png` : null),
        fileName: payload.fileName ?? null,
        fileSize: payload.fileSize ?? null,
        status: "sent",
        createdAt: new Date().toISOString(),
      };
      list.push(msg);
      return {
        fromUserId: user.id,
        dto: {
          id: msg.id,
          isMe: true,
          type: msg.type,
          text: msg.text,
          imageFile: msg.fileUrl,
          fileName: msg.fileName,
          fileSize: msg.fileSize,
          time: msg.createdAt,
          status: msg.status,
        },
      };
    });
    realtimeService?.publishToUsers([friendId], "friend_message", { ...dto, isMe: false, fromUserId });
    return dto;
  }

  async function deleteFriendMessage({ token, friendId, messageId }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const list = latest.directMessages ?? [];
      const idx = list.findIndex(
        (m) => m.id === messageId && m.fromUserId === user.id && m.toUserId === friendId,
      );
      if (idx === -1) throw new HttpError(404, "Message not found.");
      list.splice(idx, 1);
      return { messageId, deleted: true };
    });
  }

  function listCommunityMessages({ token, communityId, limit = 50, offset = 0 }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const community = (database.communities ?? []).find((c) => c.id === communityId);
    if (!community) throw new HttpError(404, "Community not found.");

    const userMap = new Map((database.users ?? []).map((u) => [u.id, u]));
    const msgs = (community.messages ?? []).map((m) => {
      const sender = userMap.get(m.userId);
      const senderName = sender?.username ?? sender?.name ?? m.authorName ?? "Member";
      return {
        id: m.id,
        senderName,
        senderInitials: getInitials(senderName),
        isAdmin: m.userId === community.adminUserId,
        isMe: m.userId === user.id,
        type: m.type ?? "text",
        text: m.text ?? null,
        imageFile: m.fileUrl ?? null,
        fileName: m.fileName ?? null,
        fileSize: m.fileSize ?? null,
        time: m.createdAt,
        status: "sent",
      };
    });
    return { communityId, ...paginate(msgs, limit, offset) };
  }

  async function sendCommunityMessage({ token, communityId, payload }) {
    const { dto, memberIds, senderId } = await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const community = (latest.communities ?? []).find((c) => c.id === communityId);
      if (!community) throw new HttpError(404, "Community not found.");
      const msg = {
        id: `cm_${randomUUID().replace(/-/g, "")}`,
        userId: user.id,
        authorName: user.username ?? user.name,
        type: String(payload.type ?? "text").toLowerCase(),
        text: payload.text ? String(payload.text).trim().slice(0, 2000) : null,
        fileUrl: payload.fileUrl ?? (payload.imageBase64 ? `/uploads/chat-${randomUUID().slice(0, 8)}.png` : null),
        fileName: payload.fileName ?? null,
        fileSize: payload.fileSize ?? null,
        createdAt: new Date().toISOString(),
      };
      (community.messages ??= []).push(msg);
      return {
        senderId: user.id,
        memberIds: [...(community.memberIds ?? [])],
        dto: {
          id: msg.id,
          senderName: msg.authorName,
          senderInitials: getInitials(msg.authorName),
          isAdmin: user.id === community.adminUserId,
          isMe: true,
          type: msg.type,
          text: msg.text,
          imageFile: msg.fileUrl,
          fileName: msg.fileName,
          fileSize: msg.fileSize,
          time: msg.createdAt,
          status: "sent",
        },
      };
    });
    const recipients = memberIds.filter((id) => id !== senderId);
    realtimeService?.publishToUsers(recipients, "community_message", { communityId, ...dto, isMe: false });
    return dto;
  }

  async function deleteCommunityMessage({ token, communityId, messageId }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const community = (latest.communities ?? []).find((c) => c.id === communityId);
      if (!community) throw new HttpError(404, "Community not found.");
      const list = community.messages ?? [];
      const idx = list.findIndex((m) => m.id === messageId && (m.userId === user.id || community.adminUserId === user.id));
      if (idx === -1) throw new HttpError(404, "Message not found.");
      list.splice(idx, 1);
      return { messageId, deleted: true };
    });
  }

  // ---------------- PROFILE, MORE SUMMARY & NOTIFICATIONS ----------------

  function getProfile({ token }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const membership = subscriptionDetails(database, user.id);
    const { nationalRank, stateRank } = computeRanks(database, user);

    return {
      userId: user.id,
      name: user.name,
      username: user.username ?? user.name,
      email: user.email,
      college: user.medicalCollege ?? "",
      batch: user.mbbsBatch ? String(user.mbbsBatch) : "",
      stateName: user.medicalState ?? "",
      isPaidMember: Boolean(membership.hasPracticeAccess),
      profileImageUrl: user.profileImagePath ? `/uploads/${user.profileImagePath}` : null,
      nationalRank,
      stateRank,
      rating: Number.isFinite(user.rating) ? user.rating : 1480,
      currentStreak: Number.isFinite(user.streak) ? user.streak : 0,
      purchasedOn: membership.subscriptionPurchasedAt ?? null,
      expiresOn: membership.subscriptionExpiresAt ?? null,
    };
  }

  async function updateProfile({ token, payload }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      user.name = payload.name.trim();
      return {
        userId: user.id,
        name: user.name,
        username: user.username ?? user.name,
      };
    });
  }

  async function updateProfilePhoto({ token, payload }) {
    const raw = String(payload.imageBase64 ?? payload.dataUrl).trim();
    const filePath = saveProfileImage
      ? await saveProfileImage(raw)
      : `mobile-avatar-${randomUUID().slice(0, 8)}.png`;

    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      user.profileImagePath = filePath;
      return {
        profileImageUrl: `/uploads/${filePath}`,
      };
    });
  }

  function getUserSummary({ token }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const { nationalRank } = computeRanks(database, user);
    const xp = (user.attemptedQuestions ?? 0) * 10 + (user.correctAnswers ?? 0) * 15;
    const level = Math.max(1, Math.floor(xp / 250) + 1);

    return {
      userName: user.username ?? user.name,
      userLevel: level,
      userXp: xp,
      tokens: tokenStatus(database, user.id),
      nationalRank,
      userRating: Number.isFinite(user.rating) ? user.rating : 1480,
    };
  }

  function listNotifications({ token, type = "all", limit = 20, offset = 0 }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const cleanType = String(type ?? "all").trim().toLowerCase();

    const items = (database.notifications ?? [])
      .filter((n) => n?.userId === user.id)
      .filter((n) => cleanType === "all" || String(n.type ?? "updates").toLowerCase() === cleanType)
      .map((n) => ({
        id: n.id,
        title: n.title ?? "",
        description: n.description ?? n.body ?? "",
        timeText: n.createdAt ?? "",
        type: n.type ?? "updates",
        section: n.section ?? "today",
        isUnread: !n.read && !n.readAt,
      }));

    const unreadCount = items.filter((n) => n.isUnread).length;
    return {
      unreadCount,
      ...paginate(items, limit, offset),
    };
  }

  async function markNotificationRead({ token, notificationId }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const item = (latest.notifications ?? []).find(
        (n) => n?.id === notificationId && n?.userId === user.id,
      );
      if (!item) throw new HttpError(404, "Notification not found.");
      item.read = true;
      item.readAt = new Date().toISOString();
      return { id: item.id, isUnread: false };
    });
  }

  // ---------------- SUBSCRIPTIONS ----------------

  function getSubscriptionPlans({ token }) {
    const database = readDatabase();
    const user = requireSessionUser(database, token);
    const membership = subscriptionDetails(database, user.id);
    return {
      currentPlan: membership.plan || null,
      hasPracticeAccess: Boolean(membership.hasPracticeAccess),
      plans: SUBSCRIPTION_PLANS,
    };
  }

  async function checkoutSubscription({ token, payload }) {
    const planId = String(payload.planId).trim().toLowerCase();
    const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId);
    if (!plan) throw new HttpError(400, "Invalid subscription plan.");

    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const orderId = `order_mob_${randomUUID().replace(/-/g, "").slice(0, 14)}`;
      (latest.paymentOrders ??= []).push({
        orderId,
        userId: user.id,
        planId: plan.id,
        amount: plan.price * 100,
        currency: "INR",
        status: "created",
        createdAt: new Date().toISOString(),
      });
      return {
        orderId,
        planId: plan.id,
        amount: plan.price,
        currency: "INR",
        status: "created",
      };
    });
  }

  async function leaveCommunity({ token, communityId }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const community = (latest.communities ?? []).find((c) => c.id === communityId);
      if (!community) throw new HttpError(404, "Community not found.");
      community.memberIds = (community.memberIds ?? []).filter((id) => id !== user.id);
      return { communityId: community.id, joined: false, membersCount: String(community.memberIds.length) };
    });
  }

  async function clearFriendMessages({ token, friendId }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const before = (latest.directMessages ?? []).length;
      latest.directMessages = (latest.directMessages ?? []).filter(
        (m) => !((m.fromUserId === user.id && m.toUserId === friendId) || (m.fromUserId === friendId && m.toUserId === user.id)),
      );
      return { friendId, cleared: true, deletedCount: before - latest.directMessages.length };
    });
  }

  async function clearCommunityMessages({ token, communityId }) {
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const community = (latest.communities ?? []).find((c) => c.id === communityId);
      if (!community) throw new HttpError(404, "Community not found.");
      if (community.adminUserId !== user.id) throw new HttpError(403, "Only community admin can clear chat.");
      const deletedCount = (community.messages ?? []).length;
      community.messages = [];
      return { communityId, cleared: true, deletedCount };
    });
  }

  async function registerDeviceToken({ token, fcmToken, platform = "android" }) {
    const cleanToken = String(fcmToken ?? "").trim();
    if (!cleanToken) throw new HttpError(400, "fcmToken is required.");
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const tokens = (user.deviceTokens ??= []);
      if (!tokens.some((t) => t.token === cleanToken)) {
        tokens.push({ token: cleanToken, platform: String(platform), updatedAt: new Date().toISOString() });
      }
      return { registered: true, count: tokens.length };
    });
  }

  async function verifySubscription({ token, payload }) {
    const orderId = String(payload?.orderId ?? "").trim();
    const paymentId = String(payload?.paymentId ?? "").trim();
    if (!orderId || !paymentId) throw new HttpError(400, "orderId and paymentId are required.");

    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      const order = (latest.paymentOrders ?? []).find((o) => o.orderId === orderId && o.userId === user.id);
      if (!order) throw new HttpError(404, "Payment order not found.");

      const nowIso = new Date().toISOString();
      order.status = "paid";
      order.paymentId = paymentId;
      order.signature = String(payload?.signature ?? "");
      order.verifiedAt = nowIso;
      order.purchasedAt = nowIso;

      user.hasPracticeAccess = true;
      user.plan = order.planId;
      user.subscriptionOrderId = order.orderId;
      user.subscriptionPurchasedAt = nowIso;

      const membership = subscriptionDetails(latest, user.id);
      return {
        verified: true,
        orderId: order.orderId,
        planId: order.planId,
        hasPracticeAccess: membership.hasPracticeAccess,
        expiresAt: membership.subscriptionExpiresAt,
      };
    });
  }

  function validateCoupon({ token, code, planId }) {
    const database = readDatabase();
    requireSessionUser(database, token);
    const cleanCode = String(code ?? "").trim().toUpperCase();
    const plan = SUBSCRIPTION_PLANS.find((p) => p.id === String(planId ?? "").toLowerCase()) ?? SUBSCRIPTION_PLANS[1];
    if (!cleanCode) throw new HttpError(400, "code is required.");
    const discounts = { MEDULLA10: 10, MEDULLA20: 20, LAUNCH50: 50 };
    const discountPercent = discounts[cleanCode] ?? 0;
    if (discountPercent === 0) throw new HttpError(400, "Invalid or expired coupon code.");
    const finalPrice = Math.max(1, Math.round(plan.price * (1 - discountPercent / 100)));
    return { valid: true, code: cleanCode, discountPercent, originalPrice: plan.price, finalPrice };
  }

  async function topUpTokens({ token, packId = "pack_50" }) {
    const packs = { pack_50: 50, pack_100: 100, pack_250: 250 };
    const added = packs[packId] ?? 50;
    return await writeDatabase.transact((latest) => {
      const user = requireSessionUser(latest, token);
      user.bonusTokens = (Number(user.bonusTokens) || 0) + added;
      return { packId, added, tokens: tokenStatus(latest, user.id) };
    });
  }

  return {
    listCommunities,
    createCommunity,
    joinCommunity,
    leaveCommunity,
    listFriends,
    listFriendRequests,
    respondFriendRequest,
    searchUsers,
    addFriend,
    listFriendMessages,
    sendFriendMessage,
    deleteFriendMessage,
    clearFriendMessages,
    listCommunityMessages,
    sendCommunityMessage,
    deleteCommunityMessage,
    clearCommunityMessages,
    getProfile,
    updateProfile,
    updateProfilePhoto,
    getUserSummary,
    listNotifications,
    markNotificationRead,
    registerDeviceToken,
    getSubscriptionPlans,
    checkoutSubscription,
    verifySubscription,
    validateCoupon,
    topUpTokens,
  };
}
