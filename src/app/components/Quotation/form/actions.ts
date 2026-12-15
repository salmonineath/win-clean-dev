"use server";

import { headers } from "next/headers";
import nodemailer, { type Transporter } from "nodemailer";
import { buildQuotationEmail } from "../email/quotationEmail";
import { parseQuotation } from "./parseQuotation";

export type SendQuotationResult =
    | { ok: true }
    | { ok: false; reason: "invalid" | "rate-limited" | "failed" };

/*
 * Basic flood protection: each visitor (by IP) can send a few requests per
 * window. Kept in memory, so it resets when the server restarts and is not
 * shared between server instances. Fine for a contact form; use a shared store
 * (e.g. Redis) if the site runs on several instances.
 */
const RATE_LIMIT = { maxRequests: 5, windowMs: 10 * 60 * 1000 };
const recentRequests = new Map<string, number[]>();

const isRateLimited = (key: string) => {
    const now = Date.now();
    const recent = (recentRequests.get(key) ?? []).filter((time) => now - time < RATE_LIMIT.windowMs);
    if (recent.length >= RATE_LIMIT.maxRequests) {
        recentRequests.set(key, recent);
        return true;
    }
    recentRequests.set(key, [...recent, now]);
    return false;
};

let transporter: Transporter | null = null;

/** SMTP connection (e.g. Gmail), created once from the SMTP_* values in .env. */
const getTransporter = () => {
    const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD } = process.env;
    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD) {
        throw new Error("SMTP settings are missing in .env");
    }
    transporter ??= nodemailer.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT),
        secure: SMTP_SECURE === "true",
        connectionTimeout: 30_000,
        greetingTimeout: 30_000,
        socketTimeout: 60_000,
        auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    });
    return transporter;
};

/**
 * Emails a quotation request to the Win Clean team (QUOTE_TO_EMAIL).
 * `honeypot` carries the value of the hidden spam trap field.
 */
export async function sendQuotationRequest(input: unknown, honeypot: string): Promise<SendQuotationResult> {
    // Pretend it worked so bots don't learn they were caught.
    if (honeypot) {
        console.warn("[quotation] Submission skipped because the honeypot was filled");
        return { ok: true };
    }

    const data = parseQuotation(input);
    if (!data) return { ok: false, reason: "invalid" };

    const requestHeaders = await headers();
    const visitor = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(visitor)) return { ok: false, reason: "rate-limited" };

    const { SMTP_FROM, QUOTE_TO_EMAIL } = process.env;
    if (!SMTP_FROM || !QUOTE_TO_EMAIL) {
        console.error("[quotation] SMTP_FROM or QUOTE_TO_EMAIL is missing in .env");
        return { ok: false, reason: "failed" };
    }

    try {
        const { subject, html, text } = buildQuotationEmail(data, new Date());
        await getTransporter().sendMail({
            from: SMTP_FROM,
            to: QUOTE_TO_EMAIL,
            replyTo: { name: data.fullName, address: data.email },
            subject,
            html,
            text,
        });
        return { ok: true };
    } catch (error) {
        console.error("[quotation] Failed to send email:", error);
        return { ok: false, reason: "failed" };
    }
}
