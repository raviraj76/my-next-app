import { GoogleGenerativeAI } from "@google/generative-ai";
const apiKey = "PASTE_YOUR_KEY_HERE";

const showModels = async () => {
  const genAI = new GoogleGenerativeAI(apiKey);
  const { models } = await genAI.listModels();
  console.log("✅ Available models:");
  models.forEach(m => console.log(" -", m.name));
};
showModels();
