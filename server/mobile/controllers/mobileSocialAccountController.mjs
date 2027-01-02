import { HttpError } from "../../security.mjs";
import { extractBearerToken } from "../middleware/bearerAuth.mjs";
import {
  validateChatMessage,
  validateCreateCommunity,
  validateProfilePhoto,
  validateProfileUpdate,
  validateSubscriptionCheckout,
} from "../validators/socialAccountValidator.mjs";

/**
 * Mobile App API: Communities, Friends, Chats, Profile, Notifications & Subscriptions HTTP controller.
 */
export function createMobileSocialAccountController({ socialAccountService, parseRequestBody, sendJson }) {
  return {
    communities(request, response, url) {
      return sendJson(response, 200, socialAccountService.listCommunities({
        token: extractBearerToken(request),
        tab: url.searchParams.get("tab") ?? "explore",
        search: url.searchParams.get("search") ?? "",
        limit: url.searchParams.get("limit") ?? "20",
        offset: url.searchParams.get("offset") ?? "0",
      }));
    },
    async createCommunity(request, response) {
      const payload = await parseRequestBody(request);
      const err = validateCreateCommunity(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 201, await socialAccountService.createCommunity({
        token: extractBearerToken(request),
        payload,
      }));
    },
    async joinCommunity(request, response, communityId) {
      return sendJson(response, 200, await socialAccountService.joinCommunity({
        token: extractBearerToken(request),
        communityId,
      }));
    },
    friends(request, response, url) {
      return sendJson(response, 200, socialAccountService.listFriends({
        token: extractBearerToken(request),
        search: url.searchParams.get("search") ?? "",
        limit: url.searchParams.get("limit") ?? "20",
        offset: url.searchParams.get("offset") ?? "0",
      }));
    },
    friendRequests(request, response) {
      return sendJson(response, 200, socialAccountService.listFriendRequests({
        token: extractBearerToken(request),
      }));
    },
    async respondFriendRequest(request, response, userId, accept) {
      return sendJson(response, 200, await socialAccountService.respondFriendRequest({
        token: extractBearerToken(request),
        requesterId: userId,
        accept,
      }));
    },
    searchUsers(request, response, url) {
      return sendJson(response, 200, socialAccountService.searchUsers({
        token: extractBearerToken(request),
        q: url.searchParams.get("q") ?? "",
        limit: url.searchParams.get("limit") ?? "20",
        offset: url.searchParams.get("offset") ?? "0",
      }));
    },
    async addFriend(request, response) {
      const payload = await parseRequestBody(request);
      return sendJson(response, 200, await socialAccountService.addFriend({
        token: extractBearerToken(request),
        targetUserId: payload?.userId ?? "",
      }));
    },
    friendMessages(request, response, friendId, url) {
      return sendJson(response, 200, socialAccountService.listFriendMessages({
        token: extractBearerToken(request),
        friendId,
        limit: url.searchParams.get("limit") ?? "50",
        offset: url.searchParams.get("offset") ?? "0",
      }));
    },
    async sendFriendMessage(request, response, friendId) {
      const payload = await parseRequestBody(request);
      const err = validateChatMessage(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 201, await socialAccountService.sendFriendMessage({
        token: extractBearerToken(request),
        friendId,
        payload,
      }));
    },
    async deleteFriendMessage(request, response, friendId, messageId) {
      return sendJson(response, 200, await socialAccountService.deleteFriendMessage({
        token: extractBearerToken(request),
        friendId,
        messageId,
      }));
    },
    communityMessages(request, response, communityId, url) {
      return sendJson(response, 200, socialAccountService.listCommunityMessages({
        token: extractBearerToken(request),
        communityId,
        limit: url.searchParams.get("limit") ?? "50",
        offset: url.searchParams.get("offset") ?? "0",
      }));
    },
    async sendCommunityMessage(request, response, communityId) {
      const payload = await parseRequestBody(request);
      const err = validateChatMessage(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 201, await socialAccountService.sendCommunityMessage({
        token: extractBearerToken(request),
        communityId,
        payload,
      }));
    },
    async deleteCommunityMessage(request, response, communityId, messageId) {
      return sendJson(response, 200, await socialAccountService.deleteCommunityMessage({
        token: extractBearerToken(request),
        communityId,
        messageId,
      }));
    },
    profile(request, response) {
      return sendJson(response, 200, socialAccountService.getProfile({
        token: extractBearerToken(request),
      }));
    },
    async updateProfile(request, response) {
      const payload = await parseRequestBody(request);
      const err = validateProfileUpdate(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 200, await socialAccountService.updateProfile({
        token: extractBearerToken(request),
        payload,
      }));
    },
    async updateProfilePhoto(request, response) {
      const payload = await parseRequestBody(request);
      const err = validateProfilePhoto(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 200, await socialAccountService.updateProfilePhoto({
        token: extractBearerToken(request),
        payload,
      }));
    },
    userSummary(request, response) {
      return sendJson(response, 200, socialAccountService.getUserSummary({
        token: extractBearerToken(request),
      }));
    },
    notifications(request, response, url) {
      return sendJson(response, 200, socialAccountService.listNotifications({
        token: extractBearerToken(request),
        type: url.searchParams.get("type") ?? "all",
        limit: url.searchParams.get("limit") ?? "20",
        offset: url.searchParams.get("offset") ?? "0",
      }));
    },
    async markNotificationRead(request, response, notificationId) {
      return sendJson(response, 200, await socialAccountService.markNotificationRead({
        token: extractBearerToken(request),
        notificationId,
      }));
    },
    subscriptionPlans(request, response) {
      return sendJson(response, 200, socialAccountService.getSubscriptionPlans({
        token: extractBearerToken(request),
      }));
    },
    async checkoutSubscription(request, response) {
      const payload = await parseRequestBody(request);
      const err = validateSubscriptionCheckout(payload);
      if (err) throw new HttpError(400, err);
      return sendJson(response, 200, await socialAccountService.checkoutSubscription({
        token: extractBearerToken(request),
        payload,
      }));
    },
    async leaveCommunity(request, response, communityId) {
      return sendJson(response, 200, await socialAccountService.leaveCommunity({
        token: extractBearerToken(request),
        communityId,
      }));
    },
    async clearFriendMessages(request, response, friendId) {
      return sendJson(response, 200, await socialAccountService.clearFriendMessages({
        token: extractBearerToken(request),
        friendId,
      }));
    },
    async clearCommunityMessages(request, response, communityId) {
      return sendJson(response, 200, await socialAccountService.clearCommunityMessages({
        token: extractBearerToken(request),
        communityId,
      }));
    },
    async registerDeviceToken(request, response) {
      const payload = await parseRequestBody(request);
      return sendJson(response, 200, await socialAccountService.registerDeviceToken({
        token: extractBearerToken(request),
        fcmToken: payload?.fcmToken,
        platform: payload?.platform,
      }));
    },
    async verifySubscription(request, response) {
      const payload = await parseRequestBody(request);
      return sendJson(response, 200, await socialAccountService.verifySubscription({
        token: extractBearerToken(request),
        payload,
      }));
    },
    async validateCoupon(request, response) {
      const payload = await parseRequestBody(request);
      return sendJson(response, 200, socialAccountService.validateCoupon({
        token: extractBearerToken(request),
        code: payload?.code,
        planId: payload?.planId,
      }));
    },
    async topUpTokens(request, response) {
      const payload = await parseRequestBody(request).catch(() => ({}));
      return sendJson(response, 200, await socialAccountService.topUpTokens({
        token: extractBearerToken(request),
        packId: payload?.packId,
      }));
    },
  };
}
