import { randomBytes } from "node:crypto";
import { HttpError } from "../security.mjs";
import { COMMUNITY_THREAD_WORD_LIMIT } from "../enums/constants.mjs";

/**
 * Community rooms & threads controller.
 */
export function createCommunityController({
  readDatabase,
  writeDatabase,
  getSessionUser,
  requireSessionUser,
  parseRequestBody,
  sendJson,
  subscriptionDetails,
  canAccessFeature,
  sanitizeCommunity,
  uploads,
}) {
  function list(request, response) {
    const database = readDatabase();
    const currentUser = getSessionUser(request, database);
    const communityAccess = canAccessFeature(subscriptionDetails(database, currentUser?.id), "community");
    const communities = database.communities.map((community) => {
      const entry = sanitizeCommunity(community, database.users, currentUser?.id ?? null);
      return communityAccess ? entry : { ...entry, messages: [] };
    });
    return sendJson(response, 200, { communities });
  }

  async function create(request, response) {
    const database = readDatabase();
    const currentUser = requireSessionUser(request, response, database);
    if (!currentUser) return;

    const payload = await parseRequestBody(request);
    const name = String(payload.name ?? "").trim();
    const description = String(payload.description ?? "").trim();
    const topic = String(payload.topic ?? "").trim();

    if (!name || !description || !topic) {
      return sendJson(response, 400, { message: "Community name, topic, and description are required." });
    }
    if (name.length > 100 || topic.length > 100 || description.length > 1000) {
      return sendJson(response, 400, { message: "Community name/topic must be under 100 characters and description under 1,000 characters." });
    }

    const { community, latestUsers } = await writeDatabase.transact((latest) => {
      const ownedCount = (latest.communities ?? []).filter((c) => c.adminUserId === currentUser.id).length;
      if (ownedCount >= 10) {
        throw new HttpError(429, "You can create up to 10 communities per account.");
      }
      if ((latest.communities ?? []).some((c) => c.name.toLowerCase() === name.toLowerCase())) {
        throw new HttpError(409, "A community with that name already exists.");
      }
      const created = {
        id: randomBytes(10).toString("hex"),
        name,
        description,
        topic,
        adminUserId: currentUser.id,
        memberIds: [currentUser.id],
        messages: [
          {
            id: randomBytes(8).toString("hex"),
            userId: null,
            userName: "Medulla Bot",
            text: `${currentUser.name} created this community. Introduce yourself and start the discussion.`,
            createdAt: new Date().toISOString(),
          },
        ],
        createdAt: new Date().toISOString(),
      };
      latest.communities ??= [];
      latest.communities.unshift(created);
      return { community: created, latestUsers: latest.users };
    });

    return sendJson(response, 201, {
      community: sanitizeCommunity(community, latestUsers, currentUser.id),
    });
  }

  async function join(request, response, communityId) {
    const database = readDatabase();
    const currentUser = requireSessionUser(request, response, database);
    if (!currentUser) return;

    const { community, latestUsers } = await writeDatabase.transact((latest) => {
      const idx = (latest.communities ?? []).findIndex((c) => c.id === communityId);
      if (idx === -1) throw new HttpError(404, "Community not found.");
      const target = latest.communities[idx];
      if (!target.memberIds.includes(currentUser.id)) {
        target.memberIds.push(currentUser.id);
        latest.communities[idx] = target;
      }
      return { community: target, latestUsers: latest.users };
    });

    return sendJson(response, 200, {
      community: sanitizeCommunity(community, latestUsers, currentUser.id),
    });
  }

  async function sendMessage(request, response, communityId) {
    const database = readDatabase();
    const currentUser = requireSessionUser(request, response, database);
    if (!currentUser) return;

    const communityIndex = database.communities.findIndex((community) => community.id === communityId);
    if (communityIndex === -1) {
      return sendJson(response, 404, { message: "Community not found." });
    }

    const community = database.communities[communityIndex];
    if (!community.memberIds.includes(currentUser.id)) {
      return sendJson(response, 403, { message: "Join the community before sending messages." });
    }

    const payload = await parseRequestBody(request);
    const text = String(payload.text ?? "").trim();
    const parentMessageId = String(payload.parentMessageId ?? "").trim() || null;
    const imageDataUrl = String(payload.imageDataUrl ?? "").trim() || null;
    const wordCount = text ? text.split(/\s+/).length : 0;
    if (!text && !imageDataUrl) {
      return sendJson(response, 400, { message: "Add text or an image before publishing." });
    }
    if (wordCount > COMMUNITY_THREAD_WORD_LIMIT) {
      return sendJson(response, 400, { message: "Threads can contain at most " + COMMUNITY_THREAD_WORD_LIMIT + " words." });
    }

    if (parentMessageId) {
      const parentMessage = community.messages.find((message) => message.id === parentMessageId);
      if (!parentMessage) {
        return sendJson(response, 404, { message: "That thread could not be found." });
      }
      if (parentMessage.parentMessageId) {
        return sendJson(response, 400, { message: "Replies can only be added to the main post." });
      }
      if (imageDataUrl) {
        return sendJson(response, 400, { message: "Images can only be attached to the main thread." });
      }
    }

    const messageId = randomBytes(8).toString("hex");
    let imagePath = null;
    if (imageDataUrl) {
      try {
        imagePath = await uploads.save(imageDataUrl);
      } catch (error) {
        return sendJson(response, 400, { message: error instanceof Error ? error.message : "Could not save that image." });
      }
    }

    let updatedCommunity, latestUsers;
    try {
      ({ updatedCommunity, latestUsers } = await writeDatabase.transact((latest) => {
        const idx = (latest.communities ?? []).findIndex((item) => item.id === communityId);
        if (idx === -1) throw new HttpError(404, "Community not found.");
        const target = latest.communities[idx];
        if (!(target.memberIds ?? []).includes(currentUser.id)) {
          throw new HttpError(403, "Join the community before sending messages.");
        }
        if (parentMessageId) {
          const parent = (target.messages ?? []).find((m) => m.id === parentMessageId);
          if (!parent) throw new HttpError(404, "That thread could not be found.");
          if (parent.parentMessageId) throw new HttpError(400, "Replies can only be added to the main post.");
        }
        target.messages.push({
          id: messageId,
          userId: currentUser.id,
          userName: currentUser.name,
          text,
          parentMessageId,
          imagePath,
          createdAt: new Date().toISOString(),
        });
        if (target.messages.length > 500) target.messages = target.messages.slice(-500);
        latest.communities[idx] = target;
        return { updatedCommunity: target, latestUsers: latest.users };
      }));
    } catch (error) {
      if (imagePath) await uploads.remove?.(imagePath).catch(() => {});
      throw error;
    }

    return sendJson(response, 200, {
      community: sanitizeCommunity(updatedCommunity, latestUsers, currentUser.id),
    });
  }

  async function removeMember(request, response, communityId, memberId) {
    const database = readDatabase();
    const currentUser = requireSessionUser(request, response, database);
    if (!currentUser) return;

    const { community, latestUsers } = await writeDatabase.transact((latest) => {
      const idx = (latest.communities ?? []).findIndex((c) => c.id === communityId);
      if (idx === -1) throw new HttpError(404, "Community not found.");
      const target = latest.communities[idx];
      if (target.adminUserId !== currentUser.id) {
        throw new HttpError(403, "Only the community admin can remove members.");
      }
      if (memberId === currentUser.id) {
        throw new HttpError(400, "The admin cannot remove themselves from the community.");
      }
      if (!target.memberIds.includes(memberId)) {
        throw new HttpError(404, "That member is not in this community.");
      }
      target.memberIds = target.memberIds.filter((id) => id !== memberId);
      const removedUser = latest.users.find((user) => user.id === memberId);
      target.messages.push({
        id: randomBytes(8).toString("hex"),
        userId: null,
        userName: "Medulla Bot",
        text: `${removedUser?.name ?? "A member"} was removed by the admin.`,
        createdAt: new Date().toISOString(),
      });
      if (target.messages.length > 500) target.messages = target.messages.slice(-500);
      latest.communities[idx] = target;
      return { community: target, latestUsers: latest.users };
    });

    return sendJson(response, 200, {
      community: sanitizeCommunity(community, latestUsers, currentUser.id),
    });
  }

  return { list, create, join, sendMessage, removeMember };
}
