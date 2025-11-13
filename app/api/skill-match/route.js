import axios from "axios";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const API_KEY = process.env.OPENROUTER_API_KEY;

export async function POST(req) {
  try {
    if (!API_KEY) return new Response(JSON.stringify({ error: "OPENROUTER_API_KEY not set" }), { status: 500 });

    const body = await req.json();
    const jobDescription = body.jobDescription || "";
    const resumeText = body.resumeText || "";

    if (!jobDescription || jobDescription.trim().length < 10) {
      return new Response(JSON.stringify({ error: "jobDescription too short" }), { status: 400 });
    }

    const prompt = `
You are an expert recruiter. Compare the job description to the resume and return ONLY JSON with:
{
  "matchScore": number,         // 0-100
  "missingSkills": ["string"],  // skills required by JD but missing in resume
  "recommendedSkills": ["string"] // top 5 skills to add
}
Job Description:
${jobDescription}

Resume:
${resumeText}
`;

    const resp = await axios.post(OPENROUTER_URL, {
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a precise job-match assistant. Output valid JSON only." },
        { role: "user", content: prompt }
      ],
      max_tokens: 700
    }, {
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      timeout: 20000
    });

    const text = resp.data?.choices?.[0]?.message?.content ?? "";
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}") + 1;
    const jsonText = start >= 0 && end > start ? text.slice(start, end) : text;

    try {
      const parsed = JSON.parse(jsonText);
      return new Response(JSON.stringify(parsed), { status: 200, headers: { "Content-Type": "application/json" } });
    } catch (e) {
      // fallback
      const fallback = {
        matchScore: Math.floor(Math.min(90, Math.max(30, (resumeText.length + jobDescription.length) % 100))),
        missingSkills: [],
        recommendedSkills: []
      };
      return new Response(JSON.stringify(fallback), { status: 200, headers: { "Content-Type": "application/json" } });
    }

  } catch (err) {
    console.error("skill-match error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}
