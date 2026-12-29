import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  company?: string; // honeypot
}

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot: silently accept bots
    if (body.company) {
      return NextResponse.json({ ok: true });
    }

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const subject = (body.subject ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios (nombre, correo y mensaje)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "El correo electrónico no es válido." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.PURELYMAIL_SMTP_HOST ?? "smtp.purelymail.com";
    const smtpPort = Number(process.env.PURELYMAIL_SMTP_PORT ?? 465);
    const smtpUser = process.env.PURELYMAIL_SMTP_USER;
    const smtpPass = process.env.PURELYMAIL_SMTP_PASS;
    const contactTo =
      process.env.CONTACT_TO ?? smtpUser ?? "juan@almacreatiastudio.work";

    if (!smtpUser || !smtpPass) {
      console.error(
        "[contact] Missing PURELYMAIL_SMTP_USER / PURELYMAIL_SMTP_PASS env vars."
      );
      return NextResponse.json(
        { error: "El servicio de correo no está configurado todavía." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });

    const mailSubject = subject
      ? `Contacto web: ${subject}`
      : `Nuevo mensaje de ${name} — Contacto web`;

    const textLines = [
      `Nombre: ${name}`,
      `Correo: ${email}`,
      phone ? `Teléfono: ${phone}` : null,
      subject ? `Asunto: ${subject}` : null,
      "",
      message,
    ].filter(Boolean);

    await transporter.sendMail({
      from: `"Web Alma Creatia" <${smtpUser}>`,
      to: contactTo,
      replyTo: `"${name}" <${email}>`,
      subject: mailSubject,
      text: textLines.join("\n"),
      html: `
        <div style="font-family: system-ui, sans-serif; line-height: 1.6;">
          <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
          <p><strong>Correo:</strong> ${escapeHtml(email)}</p>
          ${phone ? `<p><strong>Teléfono:</strong> ${escapeHtml(phone)}</p>` : ""}
          ${subject ? `<p><strong>Asunto:</strong> ${escapeHtml(subject)}</p>` : ""}
          <hr />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] Failed to send message:", error);
    return NextResponse.json(
      { error: "No pudimos enviar tu mensaje. Inténtalo de nuevo más tarde." },
      { status: 500 }
    );
  }
}
