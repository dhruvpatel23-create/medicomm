import { isValidSignupPhone } from "../../../src/lib/phoneNumber.js";

/**
 * Mobile App API: Validate login request payload.
 */
export function validateMobileLogin(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return "Send a JSON object.";
  }
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const password = typeof payload.password === "string" ? payload.password : "";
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
  if (password.length < 8 || password.length > 128) {
    return "Password must contain 8 to 128 characters.";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number.";
  }
  if (!/[^\p{L}\p{N}\s]/u.test(password)) {
    return "Password must contain at least one special character.";
  }
  return null;
}
