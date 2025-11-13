"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import axios from "axios";

/** ------------------------------
 *  Generate Cover Letter (OpenRouter + Axios)
 * ------------------------------ */
export async function generateCoverLetter(data) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  // Fetch user data
  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  // Safe fallback values (prevents undefined errors on deploy)
  const jobTitle = data.jobTitle || "the role";
  const companyName = data.companyName || "the company";

  // Prompt
  const prompt = `
Write a highly professional and impressive cover letter for a **${jobTitle}** role at **${companyName}**.

Candidate details:
- Industry: ${user.industry || "Not specified"}
- Experience: ${user.experience || "Not specified"}
- Skills: ${user.skills?.join(", ") || "Not specified"}
- Professional Summary: ${user.bio || "Not available"}

Job Description:
${data.jobDescription || "Not provided"}

Instructions:
1. Tone must be confident, enthusiastic, and professional.
2. Highlight only the most relevant skills & experience.
3. Include 1–2 measurable achievements.
4. Max length: 350–400 words.
5. Output strictly in plain text (no markdown, no bullets).
`;

  try {
    // Validate API KEY
    const API_KEY = process.env.OPENROUTER_API_KEY;
    if (!API_KEY) throw new Error("OpenRouter API key missing!");

    // Make API call
    const ai = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "You are a senior career coach and expert cover letter writer." },
          { role: "user", content: prompt },
        ],
      },
      {
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "AI Career Coach",
        },
        timeout: 20000, // prevents Vercel 10s timeout failure
      }
    );

    const text = ai.data?.choices?.[0]?.message?.content?.trim() || "";

    if (!text) throw new Error("AI returned an empty response.");

    // Save to database
    const saved = await db.coverLetter.create({
      data: {
        content: text,
        jobDescription: data.jobDescription || "",
        companyName: companyName,
        jobTitle: jobTitle,
        status: "completed",
        userId: user.id,
      },
    });

    return saved;
  } catch (err) {
    console.error("❌ COVER LETTER ERROR:", err);

    throw new Error("Failed to generate cover letter. Please try again.");
  }
}

/** ------------------------------
 *  Fetch All Cover Letters
 * ------------------------------ */
export async function getCoverLetters() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  return db.coverLetter.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
}

/** ------------------------------
 *  Fetch Single Cover Letter
 * ------------------------------ */
export async function getCoverLetter(id) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  return db.coverLetter.findUnique({
    where: { id, userId: user.id },
  });
}

/** ------------------------------
 *  Delete Cover Letter
 * ------------------------------ */
export async function deleteCoverLetter(id) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  return db.coverLetter.delete({
    where: { id, userId: user.id },
  });
}
