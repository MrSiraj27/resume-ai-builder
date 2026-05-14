/**
 * Client-side helper to call our server-side Gemini API route.
 * Never exposes the API key to the browser.
 */

export interface GeminiResult {
  text: string | null;
  error: string | null;
  rateLimited: boolean;
  retryAfter?: number;
  remaining?: number;
}

export async function generateWithAI(
  prompt: string,
  type: "summary" | "experience" | "project" | "skills" | "general" = "general"
): Promise<GeminiResult> {
  try {
    const res = await fetch("/api/gemini", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, type }),
    });

    const data = await res.json();

    if (res.status === 429) {
      const retryAfter: number = data.retryAfter ?? 60;
      return {
        text: null,
        error: data.message ?? "Too many requests. Please wait and try again.",
        rateLimited: true,
        retryAfter,
        remaining: data.remaining ?? 0,
      };
    }

    if (!res.ok) {
      return {
        text: null,
        error: data.message ?? "AI generation failed. Please try again.",
        rateLimited: false,
      };
    }

    return { text: data.text, error: null, rateLimited: false, remaining: data.remaining };
  } catch {
    return {
      text: null,
      error: "Network error – could not reach the AI service.",
      rateLimited: false,
    };
  }
}
