import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_PROMPT } from "@/data/chatContext";
import {
  detectLeadIntent,
  extractContactDetails,
  generateContextReply,
  getSuggestedFollowUps,
  type ChatTurn,
} from "@/lib/chatKnowledge";
import { createRateLimiter } from "@/lib/rateLimit";

let _genAI: GoogleGenerativeAI | null = null;
function getGenAI() {
  if (!_genAI) {
    _genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "");
  }
  return _genAI;
}

const isRateLimited = createRateLimiter(25, 60_000);

function streamTextResponse(
  text: string,
  meta: {
    suggestLead: boolean;
    detectedEmail?: string;
    detectedPhone?: string;
    followUps?: string[];
  },
  signal?: AbortSignal,
): Response {
  const encoder = new TextEncoder();
  const chunks = text.match(/[\s\S]{1,42}/g) ?? [text];
  const delayMs = chunks.length > 18 ? 10 : 14;

  const readable = new ReadableStream({
    async start(controller) {
      for (const chunk of chunks) {
        if (signal?.aborted) {
          controller.close();
          return;
        }
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ text: chunk })}\n\n`),
        );
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
      if (!signal?.aborted) {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({
              meta: {
                suggestLead: meta.suggestLead,
                detectedEmail: meta.detectedEmail,
                detectedPhone: meta.detectedPhone,
                followUps: meta.followUps,
              },
            })}\n\n`,
          ),
        );
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return Response.json(
      { error: "Too many requests. Please wait a moment." },
      { status: 429 },
    );
  }

  let messages: ChatTurn[];
  try {
    const body = await req.json();
    messages = body.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json({ error: "Messages required" }, { status: 400 });
    }
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const lastMessage = messages[messages.length - 1];
  const extracted = extractContactDetails(messages);
  const userTurns = messages.filter((m) => m.role === "user").length;
  const shouldSuggestLead =
    detectLeadIntent(lastMessage.content) ||
    Boolean(extracted.email || extracted.phone) ||
    userTurns >= 2;

  /* ─── Grounded context fallback whenever GOOGLE_API_KEY is unset ─── */
  const apiKey = process.env.GOOGLE_API_KEY?.trim();
  if (!apiKey) {
    const reply = generateContextReply(messages);
    return streamTextResponse(
      reply.text,
      {
        suggestLead: reply.suggestLead,
        detectedEmail: reply.detectedEmail,
        detectedPhone: reply.detectedPhone,
        followUps: reply.followUps,
      },
      req.signal,
    );
  }

  /* ─── Live Gemini streaming with automatic grounded fallback on failure ─── */
  try {
    const model = getGenAI().getGenerativeModel({
      model: process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    const geminiHistory = messages.slice(0, -1).map((m) => ({
      role: m.role === "assistant" ? ("model" as const) : ("user" as const),
      parts: [{ text: m.content }],
    }));

    const chat = model.startChat({ history: geminiHistory });
    const result = await chat.sendMessageStream(lastMessage.content);

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        let emittedAny = false;
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              emittedAny = true;
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ text })}\n\n`),
              );
            }
          }
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                meta: {
                  suggestLead: shouldSuggestLead,
                  detectedEmail: extracted.email,
                  detectedPhone: extracted.phone,
                  followUps: getSuggestedFollowUps(lastMessage.content),
                },
              })}\n\n`,
            ),
          );
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (err) {
          console.error("Gemini stream error; falling back to context engine:", err);
          if (!emittedAny) {
            const fallback = generateContextReply(messages);
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ text: fallback.text })}\n\n`),
            );
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({
                  meta: {
                    suggestLead: fallback.suggestLead,
                    detectedEmail: fallback.detectedEmail,
                    detectedPhone: fallback.detectedPhone,
                    followUps: fallback.followUps,
                  },
                })}\n\n`,
              ),
            );
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    });
  } catch (err) {
    console.error("Gemini init error; falling back to context engine:", err);
    const fallback = generateContextReply(messages);
    return streamTextResponse(
      fallback.text,
      {
        suggestLead: fallback.suggestLead,
        detectedEmail: fallback.detectedEmail,
        detectedPhone: fallback.detectedPhone,
        followUps: fallback.followUps,
      },
      req.signal,
    );
  }
}
