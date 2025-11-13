"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import axios from "axios";

/* ===================================================================
   1️⃣ Generate Quiz Using Axios + OpenRouter
   =================================================================== */
export async function generateQuiz() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
    select: { industry: true, skills: true },
  });

  if (!user) throw new Error("User not found");

  const prompt = `
Generate 10 technical multiple-choice interview questions for a ${user.industry} professional
skilled in ${user.skills?.join(", ") || "general tech"}.

Each question must include:
- 4 answer options
- 1 correct answer
- a short explanation

Return ONLY this JSON (no markdown, no extra text):

{
  "questions": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctAnswer": "string",
      "explanation": "string"
    }
  ]
}
`;

  try {
    const API_KEY = process.env.OPENROUTER_API_KEY;
    if (!API_KEY) throw new Error("Missing OpenRouter API key");

    const res = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "gpt-4o-mini", 
        messages: [
          { role: "system", content: "You are a senior technical interviewer creating accurate quizzes." },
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

    let text = res.data?.choices?.[0]?.message?.content || "";
    text = text.replace(/```json|```/g, "").trim();

    const start = text.indexOf("{");
    const end = text.lastIndexOf("}") + 1;
    const json = JSON.parse(text.slice(start, end));

    return json.questions;
  } catch (error) {
    console.error("❌ Error generating quiz:", error.message);
    throw new Error("Failed to generate quiz");
  }
}

/* ===================================================================
   2️⃣ Save Quiz Result to DB
   =================================================================== */
export async function saveQuizResult(questions, answers, score) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  const results = questions.map((q, i) => ({
    question: q.question,
    answer: q.correctAnswer,
    userAnswer: answers[i],
    isCorrect: q.correctAnswer === answers[i],
    explanation: q.explanation,
  }));

  const wrong = results.filter((x) => !x.isCorrect);

  let improvementTip = null;

  if (wrong.length > 0) {
    const wrongSummary = wrong
      .map(
        (q) =>
          `Q: ${q.question}\nCorrect: ${q.answer}\nYou said: ${q.userAnswer}`
      )
      .join("\n\n");

    const tipPrompt = `
Based on these incorrect interview answers:

${wrongSummary}

Give one short motivation + what the user should study next (max 2 sentences).
`;

    try {
      const API_KEY = process.env.OPENROUTER_API_KEY;

      const ai = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: "You are a helpful career coach." },
            { role: "user", content: tipPrompt },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${API_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      improvementTip = ai.data?.choices?.[0]?.message?.content || null;
    } catch (e) {
      console.error("⚠️ Failed to generate improvement tip:", e.message);
    }
  }

  return db.assessment.create({
    data: {
      userId: user.id,
      quizScore: score,
      questions: results,
      category: "Technical",
      improvementTip,
    },
  });
}

/* ===================================================================
   3️⃣ Fetch All Assessments
   =================================================================== */
export async function getAssessments() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  return db.assessment.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "asc" },
  });
}
