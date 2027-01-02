import { isValidSignupPhone } from "../../../src/lib/phoneNumber.js";

function validateOptionalSocial(payload) {
  const hasType = payload.social_login_type !== undefined && payload.social_login_type !== null && String(payload.social_login_type).trim() !== "";
  const hasToken = payload.social_login_token !== undefined && payload.social_login_token !== null && String(payload.social_login_token).trim() !== "";
  if (!hasType && !hasToken) return { isSocial: false, error: null };
  if (!hasType || !hasToken) {
    return { isSocial: true, error: "Both social_login_type and social_login_token are required together." };
  }
  const socialType = String(payload.social_login_type).trim().toLowerCase();
  const socialToken = String(payload.social_login_token).trim();
  if (!/^[a-z0-9_]{2,32}$/.test(socialType)) {
    return { isSocial: true, error: "Invalid social_login_type." };
  }
  if (socialToken.length > 2048) {
    return { isSocial: true, error: "social_login_token is too long." };
  }
  return { isSocial: true, error: null };
}

/**
 * Mobile App API: Validate login request payload.
 */
export function validateMobileLogin(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return "Send a JSON object.";
  }
  const social = validateOptionalSocial(payload);
  if (social.error) return social.error;

  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const password = typeof payload.password === "string" ? payload.password : "";

  if (social.isSocial && !password) {
    if (email && !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
      return "Enter a valid email address.";
    }
    return null;
  }

  if (!email || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    return "Enter a valid email address.";
  }
  if (!password || password.length > 128) {
    return "Password is required.";
  }
  return null;
}

/**
 * Mobile App API: Validate signup request payload.
 */
export function validateMobileSignup(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return "Send a JSON object.";
  }
  const social = validateOptionalSocial(payload);
  if (social.error) return social.error;

  const name = typeof (payload.username ?? payload.name) === "string"
    ? String(payload.username ?? payload.name).trim()
    : "";
  if (!name || name.length > 254) {
    return "Username is required.";
  }
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    return "Enter a valid email address.";
  }
  const medicalCollege = typeof payload.medicalCollege === "string" ? payload.medicalCollege.trim() : "";
  if (medicalCollege.length > 254) {
    return "Medical college must be 254 characters or fewer.";
  }
  const rawBatch = String(payload.mbbsBatch ?? payload.batch ?? "").trim();
  const batchMatch = rawBatch.match(/\b(2019|202[0-6])\b/);
  if (!batchMatch) {
    return "Select an MBBS batch from 2019 to 2026.";
  }
  const contactNumber = typeof (payload.contactNumber ?? payload.phone) === "string"
    ? String(payload.contactNumber ?? payload.phone).trim()
    : "";
  if (!isValidSignupPhone(contactNumber)) {
    return "Enter exactly 10 digits for your contact number, without a country code.";
  }
  const password = typeof payload.password === "string" ? payload.password : "";
  if (!social.isSocial || password.length > 0) {
    if (password.length < 8 || password.length > 128) {
      return "Password must contain 8 to 128 characters.";
    }
    if (!/[0-9]/.test(password)) {
      return "Password must contain at least one number.";
    }
    if (!/[^\p{L}\p{N}\s]/u.test(password)) {
      return "Password must contain at least one special character.";
    }
  }
  return null;
}
