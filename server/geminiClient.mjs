/**
 * Shared Gemini REST helper for question generation and review requests.
 */
export function resolveGeminiApiKey() {
  return process.env.GEMINI_API_KEY ?? process.env.GOOGLE_API_KEY ?? process.env.GOOGLE_AI_STUDIO_API_KEY ?? "";
}

export async function callGeminiJson({
  apiKey = resolveGeminiApiKey(),
  model = "gemini-2.5-flash",
  body,
  timeoutMs = 45000,
  errorMessage = "Gemini request failed.",
}) {
  if (!apiKey) {
    throw new Error("Gemini API key is not configured.");
  }
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      signal: AbortSignal.timeout(timeoutMs),
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify(body),
    },
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error?.message ?? errorMessage);
  }
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }
  return JSON.parse(text);
}
