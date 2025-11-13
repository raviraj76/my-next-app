"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import axios from "axios";

/* ===========================================================
   1️⃣ SAVE RESUME
   ============================================================ */
export async function saveResume(content) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  try {
    const resume = await db.resume.upsert({
      where: { userId: user.id },
      update: { content },
      create: { userId: user.id, content },
    });

    revalidatePath("/resume");
    return resume;
  } catch (error) {
    console.error("❌ Error saving resume:", error);
    throw new Error("Failed to save resume");
  }
}

/* ===========================================================
   2️⃣ FETCH RESUME
   ============================================================ */
export async function getResume() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  return db.resume.findUnique({
    where: { userId: user.id },
  });
}

/* ===========================================================
   3️⃣ AI-POWERED RESUME IMPROVER (Axios + OpenRouter)
   ============================================================ */
export async function improveWithAI({ current, type }) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
    include: { industryInsight: true },
  });

  if (!user) throw new Error("User not found");

  const industry = user.industry || "Technology";

  const prompt = `
You are a senior resume writer & ATS optimization specialist.

Rewrite and improve the following ${type} section for a candidate in the ${industry} industry.

Current Text:
"${current}"

Guidelines:
- Begin with a strong action verb
- Add measurable achievements (if possible)
- Keep concise (2–4 lines max)
- Use industry keywords & ATS-friendly phrasing
- Remove filler words
- Maintain professional tone
- Output ONLY the improved text (no markdown, no extra notes)
`;

  try {
    const API_KEY = process.env.OPENROUTER_API_KEY;
    if (!API_KEY) throw new Error("Missing OpenRouter API key");

    const res = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are an expert resume optimization engine." },
          { role: "user", content: prompt },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
        timeout: 20000,
      }
    );

    let improved = res.data?.choices?.[0]?.message?.content?.trim();

    if (!improved || improved.length < 5) {
      throw new Error("Invalid AI response");
    }

    // 🔹 Clean unwanted formatting
    improved = improved.replace(/```/g, "").trim();

    return improved;
  } catch (error) {
    console.error("❌ Error improving resume content:", error.message);

    // 🔥 Strong fallback
    return (
      current &&
      `Enhanced ${type}: ${current
        .replace(/\bI am\b/gi, "Led")
        .replace(/\bI\b/gi, "The candidate")
        .replace(/\bmy\b/gi, "their")
        .replace(/responsible for/gi, "skilled in")
        .trim()} — optimized using fallback logic.`
    );
  }
}
