import OpenAI from "openai";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file) {
      return Response.json({ error: "No file uploaded" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const base64PDF = Buffer.from(arrayBuffer).toString("base64");

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    // GPT OCR Request (correct format)
    const result = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: "Extract all readable text from this PDF clearly. Return only plain text.",
            },
            {
              type: "input_file",
              file: {
                data: base64PDF,
                mime_type: "application/pdf",
                name: "resume.pdf",
              },
            },
          ],
        },
      ],
      max_tokens: 8000,
    });

    const extractedText = result?.choices?.[0]?.message?.content || "";

    if (!extractedText || extractedText.trim().length < 5) {
      return Response.json(
        { error: "Empty text returned by OCR" },
        { status: 500 }
      );
    }

    return Response.json({ text: extractedText });

  } catch (err) {
    console.error("PDF OCR ERROR:", err);
    return Response.json(
      { error: "OCR failed", details: err.message },
      { status: 500 }
    );
  }
}
