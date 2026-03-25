import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY!);

const cleanResponseText = (text: string) =>
  text.replace(/```json|```/g, "").trim();

const extractCandidateJson = (text: string) => {
  try {
    return JSON.parse(text);
  } catch {
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");
    const firstBracket = text.indexOf("[");
    const lastBracket = text.lastIndexOf("]");

    const objectCandidate =
      firstBrace !== -1 && lastBrace !== -1
        ? text.slice(firstBrace, lastBrace + 1)
        : null;
    const arrayCandidate =
      firstBracket !== -1 && lastBracket !== -1
        ? text.slice(firstBracket, lastBracket + 1)
        : null;

    if (objectCandidate) {
      return JSON.parse(objectCandidate);
    }

    if (arrayCandidate) {
      return JSON.parse(arrayCandidate);
    }

    throw new Error("No valid JSON found in model response.");
  }
};

const objectToString = (value: Record<string, unknown>) => {
  const preferredKeys = [
    "text",
    "label",
    "title",
    "name",
    "summary",
    "reason",
    "explanation",
    "value",
    "content",
  ];

  for (const key of preferredKeys) {
    const candidate = value[key];
    if (typeof candidate === "string" && candidate.trim()) {
      return candidate;
    }
  }

  return JSON.stringify(value);
};

const coerceToSchema = (schema: z.ZodTypeAny, input: unknown): unknown => {
  if (schema instanceof z.ZodOptional || schema instanceof z.ZodNullable) {
    if (input === undefined || input === null) return input;
    return coerceToSchema(schema.unwrap(), input);
  }

  if (schema instanceof z.ZodDefault) {
    return input === undefined ? schema._def.defaultValue() : coerceToSchema(schema._def.innerType, input);
  }

  if (schema instanceof z.ZodUnion) {
    for (const option of schema._def.options) {
      const coerced = coerceToSchema(option, input);
      if (option.safeParse(coerced).success) {
        return coerced;
      }
    }
    return input;
  }

  if (schema instanceof z.ZodString) {
    if (typeof input === "string") return input;
    if (typeof input === "number" || typeof input === "boolean") {
      return String(input);
    }
    if (Array.isArray(input)) {
      return input
        .map((item) =>
          typeof item === "string"
            ? item
            : typeof item === "object" && item !== null
              ? objectToString(item as Record<string, unknown>)
              : String(item)
        )
        .join(", ");
    }
    if (typeof input === "object" && input !== null) {
      return objectToString(input as Record<string, unknown>);
    }
    return input;
  }

  if (schema instanceof z.ZodNumber) {
    if (typeof input === "number") return input;
    if (typeof input === "string") {
      const parsed = Number(input);
      return Number.isNaN(parsed) ? input : parsed;
    }
    return input;
  }

  if (schema instanceof z.ZodBoolean) {
    if (typeof input === "boolean") return input;
    if (typeof input === "string") {
      if (input.toLowerCase() === "true") return true;
      if (input.toLowerCase() === "false") return false;
    }
    return input;
  }

  if (schema instanceof z.ZodEnum) {
    if (typeof input !== "string") return input;
    const match = schema.options.find(
      (option: string) => option.toLowerCase() === input.toLowerCase()
    );
    return match ?? input;
  }

  if (schema instanceof z.ZodArray) {
    const values = Array.isArray(input)
      ? input
      : input && typeof input === "object"
        ? Object.values(input)
        : [input];

    return values.map((value) => coerceToSchema(schema.element, value));
  }

  if (schema instanceof z.ZodObject) {
    const shape = schema.shape;
    const base =
      input && typeof input === "object" && !Array.isArray(input)
        ? (input as Record<string, unknown>)
        : {};

    const output: Record<string, unknown> = {};
    for (const key of Object.keys(shape)) {
      output[key] = coerceToSchema(shape[key], base[key]);
    }
    return output;
  }

  return input;
};

export const generateStructuredContent = async <T>(
  schema: z.ZodSchema<T>,
  prompt: string,
  model = "gemini-2.5-flash"
) => {
  const result = await genAI.getGenerativeModel({ model }).generateContent(prompt);
  const text = cleanResponseText(result.response.text());
  const parsedJson = extractCandidateJson(text);
  const coerced = coerceToSchema(schema, parsedJson);

  return schema.parse(coerced);
};

export const parseStructuredContent = <T>(
  schema: z.ZodSchema<T>,
  rawText: string
) => {
  const parsedJson = extractCandidateJson(cleanResponseText(rawText));
  return schema.parse(coerceToSchema(schema, parsedJson));
};
