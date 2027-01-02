import { HttpError } from "../../security.mjs";
import { extractBearerToken } from "../middleware/bearerAuth.mjs";
import { validateMobileLogin, validateMobileSignup } from "../validators/authValidator.mjs";

/**
 * Mobile App API: Auth HTTP controller (/api/mobile/v1/auth/*).
 */
export function createMobileAuthController({ authService, parseRequestBody, sendJson }) {
  async function login(request, response) {
    const payload = await parseRequestBody(request);
    const validationError = validateMobileLogin(payload);
    if (validationError) {
      throw new HttpError(400, validationError);
    }
    const result = await authService.login(payload);
    return sendJson(response, 200, result);
  }

  async function signup(request, response) {
    const payload = await parseRequestBody(request);
    const validationError = validateMobileSignup(payload);
    if (validationError) {
      throw new HttpError(400, validationError);
    }
    const result = await authService.signup(payload);
    return sendJson(response, 201, result);
  }

  function session(request, response) {
    const token = extractBearerToken(request);
    const result = authService.getSession(token);
    return sendJson(response, 200, result);
  }

  async function logout(request, response) {
    const token = extractBearerToken(request);
    const result = await authService.logout(token);
    return sendJson(response, 200, result);
  }

  async function deleteAccount(request, response) {
    const token = extractBearerToken(request);
    const result = await authService.deleteAccount(token);
    return sendJson(response, 200, result);
  }

  function metadata(_request, response) {
    return sendJson(response, 200, authService.getMetadata());
  }

  async function forgotPassword(request, response) {
    const payload = await parseRequestBody(request);
    return sendJson(response, 200, await authService.forgotPassword(payload ?? {}));
  }

  async function resetPassword(request, response) {
    const payload = await parseRequestBody(request);
    return sendJson(response, 200, await authService.resetPassword(payload ?? {}));
  }

  async function oauth(request, response) {
    const payload = await parseRequestBody(request);
    return sendJson(response, 200, await authService.oauthLogin(payload ?? {}));
  }

  return { login, signup, session, logout, deleteAccount, metadata, forgotPassword, resetPassword, oauth };
}
