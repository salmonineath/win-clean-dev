import "server-only";
import type { Transporter } from "nodemailer";

/*
 * Sends email over SMTP from either runtime this site can run on:
 *  - Cloudflare Workers (production): `worker-mailer`, which uses Cloudflare's socket API.
 *  - Node.js (`next dev`, `next start`): `nodemailer`.
 * `nodemailer` needs Node's networking and does not work on Workers, and `worker-mailer`
 * needs `cloudflare:sockets`, which does not exist on Node. Each library is loaded only
 * in the runtime that can use it.
 */

export type MailMessage = {
    /** SMTP_FROM, either `name@example.com` or `Name <name@example.com>`. */
    from: string;
    to: string;
    replyTo?: { name?: string; address: string };
    subject: string;
    html: string;
    text: string;
};

export const isCloudflareWorker = () =>
    typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";

// Control characters (including CR and LF) must never reach an email header.
const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g;
const ADDRESS_PATTERN = /^[^\s<>()[\]\\,;:"'@]{1,64}@[^\s<>()[\]\\,;:"'@]{1,255}$/;

/** Makes a single line of text (such as a subject) safe to place in a header. */
export const cleanLine = (value: string) => value.replace(CONTROL_CHARACTERS, " ").replace(/\s+/g, " ").trim();

/** Makes a display name safe to place in a header: one line, without quote or angle-bracket characters. */
export const cleanHeaderText = (value: string) => cleanLine(value.replace(/[<>"\\]/g, ""));

/** Returns the address when it is a plain, single, well-formed email address. */
export const parseEmailAddress = (value: string): string | null => {
    const address = value.trim();
    return address.length <= 254 && ADDRESS_PATTERN.test(address) ? address : null;
};

/** Parses `Name <email>` or a bare `email`, and throws when the address is not valid. */
export const parseSender = (value: string): { name?: string; address: string } => {
    const match = value.match(/^\s*(.*?)\s*<([^<>]*)>\s*$/);
    const address = parseEmailAddress(match ? match[2] : value);
    if (!address) throw new Error("Invalid email address in the sender setting");
    const name = match ? cleanHeaderText(match[1]) : "";
    return name ? { name, address } : { address };
};

const readSettings = () => {
    const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD } = process.env;
    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD) {
        throw new Error("SMTP settings are missing (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD)");
    }
    return {
        host: SMTP_HOST,
        port: Number(SMTP_PORT),
        secure: SMTP_SECURE === "true",
        user: SMTP_USER,
        password: SMTP_PASSWORD,
    };
};

let transporter: Transporter | null = null;

const sendWithNodemailer = async (message: MailMessage) => {
    const settings = readSettings();
    if (!transporter) {
        const nodemailer = (await import("nodemailer")).default;
        transporter = nodemailer.createTransport({
            host: settings.host,
            port: settings.port,
            secure: settings.secure,
            connectionTimeout: 30_000,
            greetingTimeout: 30_000,
            socketTimeout: 60_000,
            auth: { user: settings.user, pass: settings.password },
        });
    }
    await transporter.sendMail({
        from: message.from,
        to: message.to,
        replyTo: message.replyTo,
        subject: message.subject,
        html: message.html,
        text: message.text,
    });
};

const sendWithWorkerMailer = async (message: MailMessage) => {
    const settings = readSettings();
    const from = parseSender(message.from);
    const to = parseEmailAddress(message.to);
    if (!to) throw new Error("Invalid recipient address in QUOTE_TO_EMAIL");

    // worker-mailer writes names and subjects into headers as they are, so every
    // value that came from a visitor is checked here first.
    const replyAddress = message.replyTo ? parseEmailAddress(message.replyTo.address) : null;
    if (message.replyTo && !replyAddress) throw new Error("Invalid reply-to address");
    const replyName = message.replyTo?.name ? cleanHeaderText(message.replyTo.name) : "";

    const { WorkerMailer } = await import("worker-mailer/dist/index.mjs");
    const mailer = await WorkerMailer.connect({
        host: settings.host,
        port: settings.port,
        secure: settings.secure,
        startTls: !settings.secure,
        authType: "plain",
        credentials: { username: settings.user, password: settings.password },
        // The name this client introduces itself with (EHLO). The library default is "[127.0.0.1]",
        // so use the domain of the sending mailbox instead.
        name: settings.user.split("@")[1] ?? "localhost",
        socketTimeoutMs: 30_000,
        responseTimeoutMs: 30_000,
    });
    try {
        await mailer.send({
            from: { name: from.name, email: from.address },
            to: { email: to },
            reply: replyAddress ? { name: replyName || undefined, email: replyAddress } : undefined,
            subject: cleanLine(message.subject),
            html: message.html,
            text: message.text,
        });
    } finally {
        await mailer.close();
    }
};

export const sendMail = (message: MailMessage) =>
    isCloudflareWorker() ? sendWithWorkerMailer(message) : sendWithNodemailer(message);
