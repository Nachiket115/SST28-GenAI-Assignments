import OpenAI from "openai";

let client: OpenAI | null = null;

export function getOpenAI() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  client ??= new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

  return client;
}

export async function embedTexts(texts: string[]) {
  const response = await getOpenAI().embeddings.create({
    model: "text-embedding-3-small",
    input: texts
  });

  return response.data.map((item) => item.embedding);
}
