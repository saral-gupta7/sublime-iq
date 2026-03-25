import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";

import { parseStructuredContent } from "@/lib/gemini";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY!);

const validationSchema = z.object({
  valid: z.boolean(),
  refined_topic: z.string().optional(),
  language: z.string().optional(),
});

export interface ValidationResult {
  isValid: boolean;
  refinedTopic?: string;
  language?: string;
}

export async function validateTopic(topic: string): Promise<ValidationResult> {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    You are an AI Validator for an educational platform. 
    Analyze the following user input: "${topic}".

    Your job is to determine if this is a valid topic for a standard learning course.

    STRICT RULES:
    1. If the input is gibberish, random characters, profanity, or sexually explicit, set "valid" to false.
    2. If the input is too vague (e.g., "stuff", "things"), set "valid" to false.
    3. If the input is valid, "refine" it into a professional, title-case course title. (e.g., "react" -> "React.js Fundamentals", "cooking" -> "Introduction to Culinary Arts").
    4. Detect the language of the input (e.g., "Spanish", "English").

    RETURN JSON ONLY. Format:
    {
      "valid": boolean,
      "refined_topic": string,
      "language": string
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const data = parseStructuredContent(validationSchema, result.response.text());
    return {
      isValid: data.valid,
      refinedTopic: data.refined_topic,
      language: data.language,
    };
  } catch (error) {
    console.error("Failed to validate topic!", error);
    return { isValid: false };
  }
}
