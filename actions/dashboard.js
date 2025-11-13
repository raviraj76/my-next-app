"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import axios from "axios";

/* ============================================================
   Generate Industry Insights (Axios + OpenRouter)
   ============================================================ */
export async function generateAIInsights(industry) {
  const prompt = `
You are an AI career analyst. Generate structured JSON insights for the ${industry} industry.

Return EXACTLY this JSON shape:
{
  "salaryRanges": [
    { "role": "string", "min": number, "max": number, "median": number, "location": "India" }
  ],
  "growthRate": number,
  "demandLevel": "High" | "Medium" | "Low",
  "topSkills": ["string"],
  "marketOutlook": "Positive" | "Neutral" | "Negative",
  "keyTrends": ["string"],
  "recommendedSkills": ["string"]
}
Only return valid JSON. No description, no markdown.
`;

  try {
    const API_KEY = process.env.OPENROUTER_API_KEY;
    if (!API_KEY) throw new Error("OpenRouter API key missing!");

    const ai = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an expert job market researcher.",
          },
          { role: "user", content: prompt },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "Industry Insights Generator",
        },
        timeout: 20000,
      }
    );

    let text = ai.data?.choices?.[0]?.message?.content || "";
    text = text.replace(/```json|```/g, "").trim();

    // Extract JSON safely
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}") + 1;
    const cleaned = text.slice(start, end);

    return JSON.parse(cleaned);
  } catch (error) {
    console.error("❌ AI Insights Generation Error:", error);
    return generateFallbackInsights(industry);
  }
}

/* ============================================================
   Fallback (never let the dashboard break)
   ============================================================ */
function generateFallbackInsights(industry) {
  return {
    salaryRanges: [
      { role: "Software Engineer", min: 400000, max: 1200000, median: 800000, location: "India" },
      { role: "Data Analyst", min: 350000, max: 900000, median: 600000, location: "India" },
      { role: "DevOps Engineer", min: 500000, max: 1400000, median: 950000, location: "India" },
      { role: "Product Manager", min: 800000, max: 2000000, median: 1200000, location: "India" },
      { role: "UI/UX Designer", min: 400000, max: 1100000, median: 750000, location: "India" },
    ],
    growthRate: 15,
    demandLevel: "High",
    topSkills: ["React", "Python", "Cloud", "Communication", "Problem Solving"],
    marketOutlook: "Positive",
    keyTrends: [
      "AI Integration",
      "Automation",
      "Remote Workforce",
      "Digital Transformation",
      "Cloud Adoption",
    ],
    recommendedSkills: [
      "Machine Learning",
      "Next.js",
      "System Design",
      "Prompt Engineering",
      "Cloud Security",
    ],
    note: `Fallback insights generated for ${industry}`,
  };
}

/* ============================================================
   Fetch or Generate Insights for Logged-in User
   ============================================================ */
export async function getIndustryInsights() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
    include: { industryInsight: true },
  });

  if (!user) throw new Error("User not found");

  // If not found → generate and save
  if (!user.industryInsight) {
    const insights = await generateAIInsights(user.industry);

    const newInsight = await db.industryInsight.create({
      data: {
        industry: user.industry,
        ...insights,
        nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      },
    });

    return newInsight;
  }

  return user.industryInsight;
}
