import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";

const COLORS = {
  alabaster: "#F4F0E8",
  limestone: "#E9E3D7",
  midnight: "#0D2429",
  pine: "#153339",
  charcoal: "#172B30",
  muted: "#51666B",
  cream: "#EDE8DF",
  terracotta: "#B65236",
  sage: "#4A6B5E",
  taupe: "#D4CDC0",
};

export interface MailInquiry {
  referenceId: string;
  fullName: string;
  workEmail: string;
  organization: string;
  engagementType: string;
  budgetRange: string;
  timeline: string;
  projectBrief: string;
  requiresNda: boolean;
}

export function makeReferenceId(id: string): string {
  return `CS-${id.slice(-8).toUpperCase()}`;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.CEO_RECEIVER_EMAIL
  );
}

function getTransporter() {
  const port = Number(process.env.SMTP_PORT || 587);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function shell(title: string, body: string): string {
  return `<!doctype html>
<html lang="en">
<body style="margin:0;padding:0;background:${COLORS.alabaster};font-family:Arial,Helvetica,sans-serif;color:${COLORS.charcoal};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${COLORS.alabaster};padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;border:1px solid ${COLORS.taupe};background:${COLORS.limestone};">
          <tr>
            <td style="background:${COLORS.midnight};padding:24px 32px;">
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:22px;letter-spacing:4px;color:${COLORS.cream};">${escapeHtml(siteConfig.name)}</div>
              <div style="font-size:12px;color:${COLORS.taupe};margin-top:6px;">${escapeHtml(title)}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">${body}</td>
          </tr>
          <tr>
            <td style="background:${COLORS.pine};padding:18px 32px;font-size:12px;color:${COLORS.cream};">
              ${escapeHtml(siteConfig.legalDescriptor)}<br />
              ${escapeHtml(siteConfig.email)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:10px 0;border-bottom:1px solid ${COLORS.taupe};font-size:12px;color:${COLORS.muted};width:38%;vertical-align:top;">${escapeHtml(label)}</td>
    <td style="padding:10px 0;border-bottom:1px solid ${COLORS.taupe};font-size:14px;color:${COLORS.charcoal};vertical-align:top;">${escapeHtml(value)}</td>
  </tr>`;
}

function ceoAlertHtml(data: MailInquiry): string {
  const brief = escapeHtml(data.projectBrief).replace(/\n/g, "<br />");
  const body = `
    <div style="font-size:12px;color:${COLORS.sage};letter-spacing:2px;">EXECUTIVE LEAD ALERT</div>
    <h1 style="font-family:Georgia,'Times New Roman',serif;font-size:26px;margin:8px 0 4px;color:${COLORS.charcoal};">New project inquiry</h1>
    <div style="font-size:13px;color:${COLORS.muted};margin-bottom:20px;">Reference ID: <strong style="color:${COLORS.terracotta};">${escapeHtml(data.referenceId)}</strong></div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${row("Full name", data.fullName)}
      ${row("Work email", data.workEmail)}
      ${row("Organization", data.organization)}
      ${row("Engagement model", data.engagementType)}
      ${row("Budget tier", data.budgetRange)}
      ${row("Target timeline", data.timeline)}
      ${row("Mutual NDA requested", data.requiresNda ? "Yes" : "No")}
    </table>
    <div style="font-size:12px;color:${COLORS.muted};margin:24px 0 8px;">TECHNICAL BRIEF</div>
    <div style="font-size:14px;line-height:1.6;color:${COLORS.charcoal};background:${COLORS.alabaster};border:1px solid ${COLORS.taupe};padding:16px;">${brief}</div>
    <p style="font-size:13px;color:${COLORS.muted};margin-top:20px;">Reply directly to this email to respond to the client.</p>
  `;
  return shell("Executive Lead Alert", body);
}

function clientReceiptHtml(data: MailInquiry): string {
  const firstName = escapeHtml(data.fullName.split(" ")[0] || data.fullName);
  const ndaLine = data.requiresNda
    ? `<p style="font-size:14px;line-height:1.7;margin:0 0 16px;">You requested a mutual NDA. I will send one for signature before we discuss any sensitive detail.</p>`
    : "";
  const body = `
    <div style="font-size:12px;color:${COLORS.sage};letter-spacing:2px;">BRIEF RECEIVED</div>
    <h1 style="font-family:Georgia,'Times New Roman',serif;font-size:26px;margin:8px 0 16px;color:${COLORS.charcoal};">Thank you, ${firstName}.</h1>
    <p style="font-size:14px;line-height:1.7;margin:0 0 16px;">
      Your project brief for <strong>${escapeHtml(data.organization)}</strong> has been received under Reference ID
      <strong style="color:${COLORS.terracotta};">${escapeHtml(data.referenceId)}</strong>.
    </p>
    <p style="font-size:14px;line-height:1.7;margin:0 0 16px;">
      Every inquiry is reviewed directly by ${escapeHtml(siteConfig.ceoName)} (${escapeHtml(siteConfig.ceoTitle)}). You will receive a personal response within 24 business hours.
    </p>
    ${ndaLine}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;">
      ${row("Engagement model", data.engagementType)}
      ${row("Target timeline", data.timeline)}
    </table>
    <p style="font-size:14px;line-height:1.7;margin:24px 0 0;color:${COLORS.muted};">
      Sincerely,<br />
      <strong style="color:${COLORS.charcoal};">${escapeHtml(siteConfig.ceoName)}</strong><br />
      ${escapeHtml(siteConfig.ceoTitle)} · ${escapeHtml(siteConfig.name)}
    </p>
  `;
  return shell("Technical Brief Received", body);
}

export async function sendInquiryEmails(
  data: MailInquiry
): Promise<{ sent: boolean }> {
  if (!isSmtpConfigured()) {
    console.warn("SMTP is not fully configured. Inquiry saved without email.");
    return { sent: false };
  }

  try {
    const transporter = getTransporter();
    const receiver = process.env.CEO_RECEIVER_EMAIL as string;
    const sender = process.env.SMTP_USER as string;

    await Promise.all([
      transporter.sendMail({
        from: `"${siteConfig.name}" <${sender}>`,
        to: receiver,
        replyTo: data.workEmail,
        subject: `[${data.referenceId}] New Inquiry — ${data.organization}`,
        html: ceoAlertHtml(data),
      }),
      transporter.sendMail({
        from: `"${siteConfig.ceoName} | ${siteConfig.name}" <${sender}>`,
        to: data.workEmail,
        subject: `Brief Received (${data.referenceId}) — ${siteConfig.name}`,
        html: clientReceiptHtml(data),
      }),
    ]);

    return { sent: true };
  } catch (error) {
    console.error("SMTP email dispatch failed:", error);
    return { sent: false };
  }
}