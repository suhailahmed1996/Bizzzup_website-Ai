import { createRateLimiter } from "@/lib/rateLimit";
import { PROFILE_DECKS } from "@/data/companyProfile";

const RESEND_API_URL = "https://api.resend.com/emails";
const DEFAULT_TO_EMAIL = "suhail@bizzzup.com";

const isRateLimited = createRateLimiter(10, 60_000);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return Response.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  let name = "";
  let email = "";
  let phone = "";
  let company = "";
  let deckId = "bizzzup-company-profile";

  try {
    const body = await req.json();
    name = String(body.name || "").trim().slice(0, 120);
    email = String(body.email || "").trim().slice(0, 160);
    phone = String(body.phone || "").trim().slice(0, 40);
    company = String(body.company || "").trim().slice(0, 140);
    deckId = String(body.deckId || "bizzzup-company-profile").trim();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!name) {
    return Response.json(
      { error: "Please enter your full name." },
      { status: 400 },
    );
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

  const deck =
    PROFILE_DECKS.find((d) => d.id === deckId) ?? PROFILE_DECKS[0];
  const toEmail =
    process.env.PROFILE_LEAD_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const submittedAt = new Date().toISOString();

  const subject = `[Bizzzup Profile Download] ${name}${company ? ` · ${company}` : ""}`;

  const plainText = [
    "New Company Profile PDF Download Request",
    "========================================",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone}`,
    company ? `Company: ${company}` : null,
    `Requested Deck: ${deck.title} (${deck.href})`,
    `Submitted At: ${submittedAt}`,
    `Source: https://bizzzup.com/#company-profile`,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; color: #111827; background: #ffffff;">
      <div style="border-bottom: 2px solid #0071e3; padding-bottom: 16px; margin-bottom: 24px;">
        <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: #0071e3; margin: 0 0 6px;">Bizzzup AI Labs · Company Profile Lead</p>
        <h2 style="font-size: 20px; font-weight: 700; margin: 0;">New Company Profile PDF Download</h2>
      </div>

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 13px; color: #6b7280; width: 130px;">Full Name</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 14px; font-weight: 600;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 13px; color: #6b7280;">Email ID</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 14px;">
            <a href="mailto:${escapeHtml(email)}" style="color: #0071e3; text-decoration: none;">${escapeHtml(email)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 13px; color: #6b7280;">Phone / WhatsApp</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 14px;">
            <a href="https://wa.me/${escapeHtml(digits)}" style="color: #16a34a; text-decoration: none; font-weight: 500;">${escapeHtml(phone)} (Message on WhatsApp)</a>
          </td>
        </tr>
        ${
          company
            ? `<tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 13px; color: #6b7280;">Company</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 14px;">${escapeHtml(company)}</td>
        </tr>`
            : ""
        }
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 13px; color: #6b7280;">Deck Downloaded</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 14px;">${escapeHtml(deck.title)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-size: 13px; color: #6b7280;">Timestamp (UTC)</td>
          <td style="padding: 10px 0; font-size: 13px; color: #6b7280;">${escapeHtml(submittedAt)}</td>
        </tr>
      </table>

      <p style="font-size: 12px; color: #6b7280; margin: 0;">
        Reply directly to this email to follow up with ${escapeHtml(name)}.
      </p>
    </div>
  `;

  let emailSent = false;
  const resendKey = process.env.RESEND_API_KEY?.trim();

  if (resendKey) {
    try {
      const res = await fetch(RESEND_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Bizzzup Company Profile <contact@bizzzup.com>",
          to: [toEmail],
          reply_to: email,
          subject,
          text: plainText,
          html,
        }),
      });
      if (res.ok) {
        emailSent = true;
      } else {
        const errData = await res.json().catch(() => ({}));
        console.error("Resend profile-download email error:", errData);
      }
    } catch (err) {
      console.error("Profile download email dispatch error:", err);
    }
  } else {
    console.info(
      `[profile-download] RESEND_API_KEY unset; captured lead intended for ${toEmail}:\n${plainText}`,
    );
  }

  /* Optional webhook backup if configured */
  const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "bizzzup-company-profile-download",
          toEmail,
          name,
          email,
          phone,
          company,
          deckId: deck.id,
          deckTitle: deck.title,
          submittedAt,
        }),
      });
    } catch (err) {
      console.error("Profile download webhook error:", err);
    }
  }

  return Response.json(
    {
      ok: true,
      emailSent,
      recipient: toEmail,
      downloadUrl: deck.href,
      downloadName: deck.downloadName,
      slidesUrl: deck.slidesUrl || null,
      deckTitle: deck.title,
    },
    { status: 200 },
  );
}
