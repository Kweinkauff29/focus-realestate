import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ENV_PATH = "C:\\Users\\Kevin\\New-Member-Mandatory-Matrix-Test\\.env";

export function loadEnvFile(envPath = DEFAULT_ENV_PATH) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

export async function sendMailjetEmail({ to, subject, html, fromName = "Ursula Weinkauff", replyTo = "Ursula@Focus-RealEstate.com" }) {
  loadEnvFile();
  const apiKey = process.env.MJ_API_KEY || process.env.MAILJET_API_KEY;
  const apiSecret = process.env.MJ_API_SECRET || process.env.MAILJET_SECRET_KEY;
  const fromEmail = process.env.FROM_EMAIL || "no-reply@ccorealtors.org";

  if (!apiKey || !apiSecret) {
    throw new Error("Missing MJ_API_KEY / MJ_API_SECRET in environment or .env");
  }

  const recipients = (Array.isArray(to) ? to : String(to || "").split(","))
    .map((e) => e.trim())
    .filter(Boolean)
    .map((Email) => ({ Email }));

  if (!recipients.length) {
    throw new Error("At least one recipient email is required.");
  }

  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");
  const res = await fetch("https://api.mailjet.com/v3.1/send", {
    method: "POST",
    headers: {
      "Authorization": `Basic ${auth}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      Messages: [
        {
          From: { Email: fromEmail, Name: fromName },
          ReplyTo: { Email: replyTo, Name: fromName },
          To: recipients,
          Subject: subject || "Featured Southwest Florida Listings | Ursula Weinkauff",
          TextPart: "View this email in an HTML-capable email client or visit https://ursulaweinkauff.com",
          HTMLPart: html
        }
      ]
    })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Mailjet error ${res.status}: ${JSON.stringify(data)}`);
  }
  return data;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const args = process.argv.slice(2);
  const getArg = (flag, fallback) => {
    const idx = args.indexOf(flag);
    return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
  };

  const to = getArg("--to", "");
  const file = getArg("--file", path.join(__dirname, "featured-listings-email.html"));
  const subject = getArg("--subject", "Featured Southwest Florida Listings | Ursula Weinkauff");

  if (!to) {
    console.error("Usage: node emails/send-test-email.mjs --to email1@example.com,email2@example.com [--file path.html] [--subject \"...\"]");
    process.exit(1);
  }

  const html = fs.readFileSync(path.resolve(file), "utf8");
  const result = await sendMailjetEmail({ to, subject, html });
  console.log("Mailjet send result:", JSON.stringify(result, null, 2));
}
