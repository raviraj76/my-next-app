"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import axios from "axios";

/* ---------------------------------------------------------
   1️⃣ UNIVERSAL AI INSIGHT GENERATOR (Axios + OpenRouter)
---------------------------------------------------------- */
async function fetchAIInsights(industry) {
  const prompt = `
  You are an expert job-market analyst.

  Generate structured insights for the ${industry} industry.

  Include:
  1. 5 job roles with INR salary ranges (min, max, median)
  2. Growth rate (%)
  3. Demand level (High | Medium | Low)
  4. Top 5 skills
  5. Market outlook
  6. 5 Key trends
  7. 5 Recommended skills

  Return ONLY valid JSON with this structure:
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
  `;

  try {
    const res = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You generate structured industry insights." },
          { role: "user", content: prompt },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        timeout: 25000,
      }
    );

    let text = res.data?.choices?.[0]?.message?.content || "";
    text = text.replace(/```json|```/g, "").trim();

    const start = text.indexOf("{");
    const end = text.lastIndexOf("}") + 1;

    return JSON.parse(text.slice(start, end));
  } catch (err) {
    console.error("⚠️ AI Insight Error:", err.message);

    // Fallback — stable default
    return {
      salaryRanges: [
        { role: "Software Engineer", min: 400000, max: 1200000, median: 800000, location: "India" },
        { role: "Data Analyst", min: 350000, max: 900000, median: 600000, location: "India" },
      ],
      growthRate: 12,
      demandLevel: "High",
      topSkills: ["React", "Node.js", "SQL", "Cloud", "Python"],
      marketOutlook: "Positive",
      keyTrends: ["Automation", "AI Adoption", "Remote Work", "SaaS", "Cybersecurity"],
      recommendedSkills: ["Next.js", "ML Basics", "System Design", "DevOps", "Prompt Engineering"],
    };
  }
}

/* ---------------------------------------------------------
   2️⃣ UPDATE USER + AUTO-GENERATE INSIGHTS
---------------------------------------------------------- */
export async function updateUser(data) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) throw new Error("User not found");

  try {
    // Clean skills input
    const skillsArray =
      typeof data.skills === "string"
        ? data.skills.split(",").map((s) => s.trim())
        : data.skills || [];

    // Check if insights exist
    let industryInsight = await db.industryInsight.findUnique({
      where: { industry: data.industry },
    });

    // Generate insight only when missing
    if (!industryInsight) {
      console.log(`🧠 Creating insights for ${data.industry}...`);
      const insights = await fetchAIInsights(data.industry);

      industryInsight = await db.industryInsight.create({
        data: {
          industry: data.industry,
          ...insights,
          nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      });
    }

    // Update user profile
    const updatedUser = await db.user.update({
      where: { id: user.id },
      data: {
        industry: data.industry,
        experience: data.experience,
        bio: data.bio,
        skills: skillsArray,
      },
    });

    revalidatePath("/");
    return updatedUser;
  } catch (err) {
    console.error("❌ Profile Update Error:", err.message);
    throw new Error("Failed to update profile. Try again.");
  }
}

/* ---------------------------------------------------------
   3️⃣ ONBOARDING STATUS
---------------------------------------------------------- */
export async function getUserOnboardingStatus() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  try {
    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
      select: { industry: true },
    });

    return { isOnboarded: !!user?.industry };
  } catch (err) {
    console.error("❌ Onboarding Status Error:", err.message);
    throw new Error("Failed to fetch onboarding status");
  }
}
