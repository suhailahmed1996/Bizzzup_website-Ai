export const DISCOVERY_CALL_URL =
  "https://calendly.com/uxd-suhail/discussion-45mins";

export const WHATSAPP_NUMBER = "919003020030";
export const WHATSAPP_DISPLAY = "+91 9003 020 030";

export interface WhatsAppLeadPayload {
  name?: string;
  email: string;
  phone: string;
  requirement?: string;
  recentTopic?: string;
}

export function formatWhatsAppLeadMessage(lead: WhatsAppLeadPayload): string {
  const lines = [
    "Hi Suhail, I'm reaching out from Bizzzup AI Labs (Website Chat):",
    "",
    lead.name?.trim() ? `• Name: ${lead.name.trim()}` : null,
    `• Email: ${lead.email.trim()}`,
    `• Phone / WhatsApp: ${lead.phone.trim()}`,
    lead.requirement?.trim()
      ? `• Requirement: ${lead.requirement.trim()}`
      : null,
    lead.recentTopic?.trim() &&
    lead.recentTopic.trim() !== lead.requirement?.trim()
      ? `• Chat Context: ${lead.recentTopic.trim()}`
      : null,
    "",
    "Looking forward to connecting on a 1-on-1 discovery call.",
  ].filter((line): line is string => line !== null);

  return lines.join("\n");
}

export function buildWhatsAppLeadUrl(lead: WhatsAppLeadPayload): string {
  const text = formatWhatsAppLeadMessage(lead);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
