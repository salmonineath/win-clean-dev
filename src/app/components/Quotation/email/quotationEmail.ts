import {
    AREA_LABEL,
    CONTRACT_TYPES,
    DESIRED_STARTS,
    PREFERRED_CONTACTS,
    PROPERTY_TYPES,
    SERVICES,
    formatArea,
    labelOf,
    type QuotationData,
} from "../form/data";

/*
 * Email sent to the Win Clean team for each quotation request. Built with
 * tables and inline styles because many email apps ignore <style> and flexbox.
 * Every value the customer typed is HTML-escaped before it goes in.
 */

type Row = { label: string; value: string };
type Section = { title: string; rows: Row[] };

const BRAND_BLUE = "#1A5192";
const TEXT = "#181D27";
const MUTED = "#535862";
const BORDER = "#D5D7DA";
const EMPTY = "—";

const escapeHtml = (value: string) =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

/** Escapes, keeps the customer's line breaks, and shows "—" for empty answers. */
const formatValue = (value: string) => (value ? escapeHtml(value).replace(/\r?\n/g, "<br>") : EMPTY);

const buildSections = (data: QuotationData): Section[] => [
    {
        title: "Property",
        rows: [
            { label: "Property type", value: labelOf(PROPERTY_TYPES, data.propertyType) },
            { label: "Property location", value: data.location ?? "" },
            { label: "Number of floors", value: data.floors },
            { label: AREA_LABEL, value: formatArea(data.area) },
        ],
    },
    {
        title: "Services",
        rows: [
            {
                label: "Required services",
                value: SERVICES.filter(({ value }) => data.services.includes(value))
                    .map(({ label }) => label)
                    .join(", "),
            },
            { label: "Contract type", value: labelOf(CONTRACT_TYPES, data.contractType) },
            { label: "Desired start", value: labelOf(DESIRED_STARTS, data.desiredStart) },
        ],
    },
    {
        title: "Customer",
        rows: [
            { label: "Full name", value: data.fullName },
            { label: "Company", value: data.company },
            { label: "Email", value: data.email },
            { label: "Phone", value: data.phone },
            { label: "Preferred contact", value: labelOf(PREFERRED_CONTACTS, data.preferredContact) },
            { label: "Additional information", value: data.additionalInfo },
        ],
    },
];

const renderSection = ({ title, rows }: Section) => `
    <tr>
      <td style="padding:24px 32px 0;">
        <h2 style="margin:0 0 12px;font-size:18px;line-height:26px;font-weight:600;color:${BRAND_BLUE};">${title}</h2>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          ${rows
              .map(
                  ({ label, value }) => `
          <tr>
            <td valign="top" style="width:40%;padding:10px 12px 10px 0;border-top:1px solid ${BORDER};font-size:14px;line-height:20px;color:${MUTED};">${label}</td>
            <td valign="top" style="padding:10px 0;border-top:1px solid ${BORDER};font-size:15px;line-height:22px;color:${TEXT};word-break:break-word;">${formatValue(value)}</td>
          </tr>`,
              )
              .join("")}
        </table>
      </td>
    </tr>`;

export const buildQuotationEmail = (data: QuotationData, submittedAt: Date) => {
    const sections = buildSections(data);
    const propertyType = labelOf(PROPERTY_TYPES, data.propertyType);
    // Line breaks are collapsed so a name can't add extra lines to the subject.
    const subject = `New quote request – ${data.fullName.replace(/\s+/g, " ")} (${propertyType})`;

    const sentAt = new Intl.DateTimeFormat("en-GB", {
        dateStyle: "long",
        timeStyle: "short",
        timeZone: "Asia/Phnom_Penh",
    }).format(submittedAt);

    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background:#F5F5F5;font-family:Inter,Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F5F5;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border:1px solid ${BORDER};border-radius:12px;overflow:hidden;">
            <tr>
              <td style="background:${BRAND_BLUE};padding:24px 32px;">
                <p style="margin:0;font-size:12px;line-height:16px;letter-spacing:0.04em;text-transform:uppercase;color:#FFFFFF;opacity:0.8;">Win Clean Cambodia · Website</p>
                <h1 style="margin:6px 0 0;font-size:22px;line-height:30px;font-weight:600;color:#FFFFFF;">New quote request</h1>
                <p style="margin:6px 0 0;font-size:14px;line-height:20px;color:#FFFFFF;opacity:0.8;">Sent ${escapeHtml(sentAt)} (Phnom Penh time)</p>
              </td>
            </tr>
            ${sections.map(renderSection).join("")}
            <tr>
              <td style="padding:24px 32px 32px;">
                <p style="margin:0;padding:16px;background:#F2F9FD;border-left:4px solid ${BRAND_BLUE};font-size:14px;line-height:20px;color:${TEXT};">
                  Reply to this email to answer ${escapeHtml(data.fullName)} directly.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

    // Plain-text version for email apps that don't show HTML.
    const text = [
        "New quote request",
        `Sent ${sentAt} (Phnom Penh time)`,
        ...sections.flatMap(({ title, rows }) => [
            "",
            title.toUpperCase(),
            ...rows.map(({ label, value }) => `${label}: ${value || EMPTY}`),
        ]),
        "",
        `Reply to this email to answer ${data.fullName} directly.`,
    ].join("\n");

    return { subject, html, text };
};
