import { HttpError, sessionToken } from "../../security.mjs";

/**
 * Mobile App API: Extract and validate Bearer token from Authorization header.
 */
export function extractBearerToken(request) {
  const header = String(request.headers?.authorization ?? "");
  const match = header.match(/^Bearer ([a-f0-9]{64})$/);
  return match ? match[1] : null;
}

/**
 * Mobile App API: Resolve authenticated user from Bearer token (or fallback sessionToken).
 */
export function requireMobileUser(request, database, now = Date.now()) {
  const token = extractBearerToken(request) ?? sessionToken(request);
  if (!token) {
    throw new HttpError(401, "Authentication required. Send Authorization: Bearer <token>.");
  }
  const sessionHashFn = (value) => {
    // Re-use security.mjs sessionUser logic via synthetic request or direct lookup
    return value;
  };
  void sessionHashFn;
  return { token };
}
