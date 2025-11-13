import axios from "axios";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const API_KEY = process.env.OPENROUTER_API_KEY;

export async function POST(req) {
  try {
    if (!API_KEY) return new Response(JSON.stringify({ error: "OPENROUTER_API_KEY not set" }), { status: 500 });

    const body = await req.json();
    const resumeText = body.resumeText || "";

    if (!resumeText || resumeText.trim().length < 10) {
      return new Response(JSON.stringify({ error: "resumeText too short" }), { status: 400 });
    }

    // Prompt for ATS scoring
    const prompt = `
Rate the following resume for ATS compatibility (score 0-100). Return JSON only exactly in this format:
{
  "score": number,
  "issues": ["string", ...],
  "suggestions": ["string", ...]
}
Resume:
${resumeText}
`;

    const resp = await axios.post(OPENROUTER_URL, {
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are an expert resume & ATS analyzer. Output valid JSON only." },
        { role: "user", content: prompt }
      ],
      max_tokens: 700,
    }, {
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      timeout: 20000
    });

    const text = resp.data?.choices?.[0]?.message?.content ?? "";
    // try to extract JSON
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}") + 1;
    const jsonText = start >= 0 && end > start ? text.slice(start, end) : text;

    try {
      const parsed = JSON.parse(jsonText);
      return new Response(JSON.stringify(parsed), { status: 200, headers: { "Content-Type": "application/json" } });
    } catch (e) {
      // fallback simple heuristic scoring if LLM returned invalid JSON
      const fallbackScore = Math.min(90, Math.max(40, Math.floor(resumeText.length / 20)));
      const fallback = {
        score: fallbackScore,
        issues: ["Could not parse AI response; returned fallback score."],
        suggestions: ["Ensure section headings (Experience, Education, Skills) and use plain text; use keywords from JD."]
      };
      return new Response(JSON.stringify(fallback), { status: 200, headers: { "Content-Type": "application/json" } });
    }

  } catch (err) {
    console.error("ATS route error:", err?.message ?? err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}
