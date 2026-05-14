import { NextRequest, NextResponse } from "next/server";

// ── In-memory rate limiter ────────────────────────────────────────────────────
interface RateBucket {
  count: number;
  resetAt: number;
}

const ipBuckets = new Map<string, RateBucket>();
let globalBucket: RateBucket = { count: 0, resetAt: Date.now() + 60_000 };

const PER_IP_LIMIT = 10;
const GLOBAL_LIMIT = 60;
const WINDOW_MS = 3_600_000;

/**
 * Robustly extract clean bullet text from Gemini output.
 *
 * Handles Gemini's broken formats:
 *   • Bullet one.• Bullet two.   ← multiple bullets crammed on one line
 *   - Bullet\n- Bullet           ← correct hyphen format
 *   **Bold verb** rest           ← markdown bold
 */
function extractBullets(raw: string): string[] {
  // Insert newlines before inline bullet chars to split crammed bullets
  const expanded = raw
    .replace(/([^\n])•/g, "$1\n•")    // newline before • not at line start
    .replace(/([^\n])-\s(?=[A-Z])/g, "$1\n- ") // newline before "- Verb" mid-line
    .split(/\r?\n/);

  const bullets: string[] = [];

  for (const line of expanded) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // Strip leading bullet markers
    let clean = trimmed
      .replace(/^[•\-*]\s*/, "")
      .replace(/^\d+[.)]\s*/, "")
      .replace(/\*\*(.*?)\*\*/g, "$1") // strip markdown bold
      .trim();

    if (clean.length < 15) continue;
    bullets.push(clean);
  }

  // Deduplicate by first 60 normalized chars
  const seen = new Set<string>();
  return bullets.filter((b) => {
    const key = b.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 60);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Convert raw Gemini text into a clean "• Bullet" list string. */
function normalizeToBulletList(text: string, max = 6): string {
  const bullets = extractBullets(text).slice(0, max);

  // Drop the last bullet if it looks truncated (doesn't end with punctuation)
  const complete = bullets.filter((b, i) => {
    if (i < bullets.length - 1) return true; // keep all except possibly the last
    return /[.!%)\]"']$/.test(b.trim());     // last bullet must end with punctuation
  });

  return complete.map((b) => `• ${b}`).join("\n");
}

function getTextFromGeminiResponse(data: any): string {
  return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfter: number; remaining: number } {
  const now = Date.now();

  if (now > globalBucket.resetAt) {
    globalBucket = { count: 0, resetAt: now + WINDOW_MS };
  }

  const ipBucket = ipBuckets.get(ip) ?? { count: 0, resetAt: now + WINDOW_MS };
  if (now > ipBucket.resetAt) {
    ipBucket.count = 0;
    ipBucket.resetAt = now + WINDOW_MS;
  }

  const retryAfter = Math.ceil(
    (Math.max(globalBucket.resetAt, ipBucket.resetAt) - now) / 1000
  );

  if (globalBucket.count >= GLOBAL_LIMIT || ipBucket.count >= PER_IP_LIMIT) {
    return { allowed: false, retryAfter, remaining: 0 };
  }

  globalBucket.count++;
  ipBucket.count++;
  ipBuckets.set(ip, ipBucket);

  if (ipBuckets.size > 5000) {
    for (const [key, bucket] of ipBuckets) {
      if (now > bucket.resetAt) ipBuckets.delete(key);
    }
  }

  const remaining = PER_IP_LIMIT - ipBucket.count;
  return { allowed: true, retryAfter: 0, remaining };
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  const { allowed, retryAfter, remaining } = checkRateLimit(ip);

  if (!allowed) {
    return NextResponse.json(
      {
        error: "rate_limited",
        message: `You have reached your AI limit. Please wait ${Math.ceil(retryAfter / 60)} minutes and try again.`,
        retryAfter,
        remaining: 0,
      },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  let body: { prompt?: string; type?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "invalid_request", message: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const { prompt, type } = body;
  if (!prompt || typeof prompt !== "string") {
    return NextResponse.json(
      { error: "invalid_request", message: "Missing prompt." },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "server_error", message: "AI service not configured." },
      { status: 500 }
    );
  }

  // ── System instructions ────────────────────────────────────────────────────
  const systemInstruction =
    type === "summary"
      ? `You are a professional resume writer. Write a strong 4–5 sentence professional summary.
Cover: experience level, core skills, key achievements, career goals.
Tone: first-person implied (no "I").
Return ONLY the summary text. No bullet points. No extra formatting.`

      : type === "experience"
      ? `You are a professional resume writer. Generate EXACTLY 6 resume bullet points for a work experience entry.

FORMAT — follow exactly:
- Output exactly 6 lines.
- Each line must start with "- " (hyphen + space). Do NOT use bullet characters like •.
- ONE bullet per line. Never combine two bullets on the same line.
- No blank lines between bullets. No intro sentence. No outro. Just the 6 lines.

CONTENT — follow exactly:
- Start each bullet with a DIFFERENT strong action verb. Never reuse any verb.
- Cover 6 DIFFERENT aspects of the role (e.g. technical work, leadership, process improvement, measurable outcome, tooling, collaboration). Choose the most relevant for the context.
- Include specific numbers, percentages, timeframes, or scale wherever plausible.
- Tailor every bullet to the user's actual job title and context. No generic filler.
- Never repeat any phrase, idea, or sentence pattern across the 6 bullets.`

      : type === "project"
      ? `You are a professional resume writer. Generate EXACTLY 6 resume bullet points for a project section.

FORMAT — follow exactly:
- Output exactly 6 lines.
- Each line must start with "- " (hyphen + space). Do NOT use bullet characters like •.
- ONE bullet per line. Never combine two bullets on the same line.
- No blank lines between bullets. No intro sentence. No outro. Just the 6 lines.

CONTENT — follow exactly:
- Start each bullet with a DIFFERENT strong action verb. Never reuse any verb.
- Cover 6 DIFFERENT dimensions (e.g. architecture, a key feature, a challenge solved, a performance win, a tool/library choice, deployment approach). Choose the most relevant.
- Include concrete technical details and measurable outcomes wherever possible.
- Tailor every bullet to the user's actual project. No generic filler.
- Never repeat any phrase, idea, or sentence pattern across the 6 bullets.`

      : type === "skills"
      ? `You are a professional resume writer. Suggest 10–12 relevant skills as a comma-separated list based on the context provided. Return ONLY the comma-separated list. No extra text.`

      : `You are a helpful AI resume assistant. Always provide very short, concise, and to-the-point answers. Avoid long explanations and do not write long paragraphs. Return only the requested content.`;

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 1500, temperature: 0.7 },
        }),
      }
    );

    if (!geminiRes.ok) {
      let errData: any = {};
      try { errData = await geminiRes.json(); } catch { /* ignore */ }
      const status = geminiRes.status;

      if (status === 429 || errData?.error?.status === "RESOURCE_EXHAUSTED") {
        return NextResponse.json(
          { error: "quota_exceeded", message: "The AI quota has been reached. Please try again later." },
          { status: 429 }
        );
      }

      return NextResponse.json(
        {
          error: "ai_error",
          message: errData?.error?.message || "AI service returned an error. Please try again.",
        },
        { status: 500 }
      );
    }

    const data = await geminiRes.json();
    let text: string = getTextFromGeminiResponse(data);

    // ── Retry if we didn't get enough distinct bullets ─────────────────────
    if (
      (type === "experience" || type === "project") &&
      extractBullets(text).length < 5
    ) {
      const reinforcementPrompt =
        `${prompt}\n\n` +
        `Your previous response did not produce 6 distinct bullet points. ` +
        `Output EXACTLY 6 lines now. Each line must start with "- " (hyphen + space). ` +
        `ONE bullet per line — never combine two bullets on the same line. ` +
        `Each bullet must use a DIFFERENT action verb and cover a DIFFERENT aspect. ` +
        `No repeated verbs. No repeated ideas. No intro. No outro. Just 6 lines.`;

      const secondRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: [{ parts: [{ text: reinforcementPrompt }] }],
            generationConfig: { maxOutputTokens: 1500, temperature: 0.55 },
          }),
        }
      );

      if (secondRes.ok) {
        const secondData = await secondRes.json();
        const secondText = getTextFromGeminiResponse(secondData);
        if (secondText) text = secondText;
      }
    }

    // ── Normalize to clean "• text" format ────────────────────────────────
    if (type === "experience" || type === "project") {
      text = normalizeToBulletList(text, 6);
    }

    if (!text) {
      return NextResponse.json(
        { error: "empty_response", message: "AI returned an empty response. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ text, remaining });
  } catch (err) {
    return NextResponse.json(
      { error: "network_error", message: "Could not reach the AI service. Please try again." },
      { status: 503 }
    );
  }
}

export async function GET(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  const { remaining } = checkRateLimit(ip);
  return NextResponse.json({ remaining });
}