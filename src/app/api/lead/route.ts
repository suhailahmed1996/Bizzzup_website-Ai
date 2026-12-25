import { createRateLimiter } from "@/lib/rateLimit";
import {
  WHATSAPP_NUMBER,
  buildWhatsAppLeadUrl,
  formatWhatsAppLeadMessage,
} from "@/lib/links";

const isRateLimited = createRateLimiter(10, 60_000);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return Response.json(
      { error: "Too many submissions. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  let name = "";
  let email = "";
  let phone = "";
  let requirement = "";
  let recentTopic = "";

  try {
    const body = await req.json();
    name = String(body.name || "").trim().slice(0, 120);
    email = String(body.email || "").trim().slice(0, 160);
    phone = String(body.phone || "").trim().slice(0, 40);
    requirement = String(body.requirement || "").trim().slice(0, 600);
    recentTopic = String(body.recentTopic || "").trim().slice(0, 300);
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!email || !EMAIL_RE.test(email)) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return Response.json(
      { error: "Please enter a valid phone / WhatsApp number." },
      { status: 400 },
    );
  }

  const payload = { name, email, phone, requirement, recentTopic };
  const formattedMessage = formatWhatsAppLeadMessage(payload);
  const whatsappUrl = buildWhatsAppLeadUrl(payload);

  const channels = {
    whatsappDirectLink: true,
    whatsappCloudApi: false,
    webhook: false,
    emailAlert: false,
  };

  /* Optional server-side WhatsApp Cloud API delivery when configured */
  const waToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const waPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const waRecipient =
    process.env.WHATSAPP_RECIPIENT_NUMBER?.trim() || WHATSAPP_NUMBER;

  if (waToken && waPhoneId) {
    try {
      const waRes = await fetch(
        `https://graph.facebook.com/v21.0/${waPhoneId}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${waToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: waRecipient,
            type: "text",
            text: { body: formattedMessage },
          }),
        },
      );
      if (waRes.ok) channels.whatsappCloudApi = true;
    } catch (err) {
      console.error("WhatsApp Cloud API dispatch error:", err);
    }
  }

  /* Optional webhook (e.g., Make / n8n / Zapier WhatsApp automation) */
  const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const whRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "bizzzup-chat",
          timestamp: new Date().toISOString(),
          ...payload,
          formattedMessage,
          whatsappUrl,
        }),
      });
      if (whRes.ok) channels.webhook = true;
    } catch (err) {
      console.error("Lead webhook dispatch error:", err);
    }
  }

  /* Optional Resend email backup to hello@bizzzup.com */
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Bizzzup AI Chat <contact@bizzzup.com>",
          to: ["suhail@bizzzup.com", "hello@bizzzup.com"],
          reply_to: email,
          subject: `[Bizzzup Chat Lead] ${name || email} (${phone})`,
          text: formattedMessage,
        }),
      });
      if (emailRes.ok) channels.emailAlert = true;
    } catch (err) {
      console.error("Resend lead alert error:", err);
    }
  }

  return Response.json(
    {
      ok: true,
      whatsappUrl,
      formattedMessage,
      channels,
    },
    { status: 200 },
  );
}
