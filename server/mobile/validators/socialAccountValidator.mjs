/**
 * Mobile App API: Validators for Community, Friends, Chat, Profile, Notifications, and Subscriptions.
 */
export function validateCreateCommunity(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  const title = String(payload.title ?? "").trim();
  if (title.length < 2 || title.length > 100) return "title must be between 2 and 100 characters.";
  const desc = String(payload.description ?? "").trim();
  if (desc.length > 1000) return "description must be under 1,000 characters.";
  return null;
}

export function validateChatMessage(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  const type = String(payload.type ?? "text").trim().toLowerCase();
  if (!["text", "image", "pdf"].includes(type)) return "type must be text, image, or pdf.";
  if (type === "text" && (!payload.text || !String(payload.text).trim())) {
    return "text is required for text messages.";
  }
  if (type !== "text" && (!payload.fileUrl || !String(payload.fileUrl).trim())) {
    return "fileUrl is required for media messages.";
  }
  return null;
}

export function validateProfileUpdate(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  const name = String(payload.name ?? "").trim();
  if (name.length < 2 || name.length > 80) return "name must be between 2 and 80 characters.";
  return null;
}

export function validateProfilePhoto(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  const raw = String(payload.imageBase64 ?? payload.dataUrl ?? "").trim();
  if (!raw) return "imageBase64 or dataUrl is required.";
  // Base64 of 5 MB is ~6.8 MB string length.
  if (raw.length > 7_200_000) return "Profile photo must not exceed 5 MB.";
  return null;
}

export function validateSubscriptionCheckout(payload) {
  if (!payload || typeof payload !== "object") return "Request body must be a JSON object.";
  const planId = String(payload.planId ?? "").trim().toLowerCase();
  if (!["lite", "ultra", "premium"].includes(planId)) return "planId must be lite, ultra, or premium.";
  return null;
}
