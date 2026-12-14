import fs from "node:fs";
import path from "node:path";
import { sendMailjetEmail } from "./send-test-email.mjs";

const BACKUP_DIR = "C:\\Users\\Kevin\\ursula-bombbomb-backup";
const LISTS_DIR = path.join(BACKUP_DIR, "lists");

function loadSuppressedEmails() {
  const suppressed = new Set();
  const supPath = path.join(LISTS_DIR, "Suppression_List.json");
  if (fs.existsSync(supPath)) {
    const rows = JSON.parse(fs.readFileSync(supPath, "utf8"));
    for (const r of rows) {
      if (r?.email) suppressed.add(String(r.email).trim().toLowerCase());
    }
  }
  const mergedPath = path.join(BACKUP_DIR, "all_contacts_merged.json");
  if (fs.existsSync(mergedPath)) {
    const rows = JSON.parse(fs.readFileSync(mergedPath, "utf8"));
    for (const r of rows) {
      if ((r?.is_suppressed || r?.opt_out) && r?.email) {
        suppressed.add(String(r.email).trim().toLowerCase());
      }
    }
  }
  return suppressed;
}

function listAvailableLists() {
  if (!fs.existsSync(LISTS_DIR)) return [];
  return fs.readdirSync(LISTS_DIR)
    .filter((f) => f.endsWith(".json") && f !== "Suppression_List.json")
    .map((f) => f.replace(/\.json$/, ""));
}

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
};

if (args.includes("--lists")) {
  console.log("Available backed-up lists:", listAvailableLists().join(", "));
  process.exit(0);
}

const listName = getArg("--list", "");
const file = getArg("--file", "");
const subject = getArg("--subject", "Southwest Florida Real Estate Update | Ursula Weinkauff");
const dryRun = args.includes("--dry-run");

if (!listName || !file) {
  console.log("Usage:");
  console.log("  node emails/send-to-list.mjs --lists");
  console.log('  node emails/send-to-list.mjs --list Newsletter --file path/to/email.html --subject "..." [--dry-run]');
  process.exit(1);
}

const listPath = path.join(LISTS_DIR, `${listName.replace(/[^a-zA-Z0-9._-]+/g, "_")}.json`);
if (!fs.existsSync(listPath)) {
  console.error(`List not found: ${listPath}`);
  console.error("Available lists:", listAvailableLists().join(", "));
  process.exit(1);
}

const suppressed = loadSuppressedEmails();
const rawContacts = JSON.parse(fs.readFileSync(listPath, "utf8"));
const eligible = [];
let skipped = 0;
const seen = new Set();

for (const c of rawContacts) {
  const email = String(c?.email || "").trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    skipped++;
    continue;
  }
  if (seen.has(email) || suppressed.has(email) || c.is_suppressed === "1" || c.opt_out === "1") {
    skipped++;
    continue;
  }
  seen.add(email);
  eligible.push({
    email: c.email.trim(),
    firstName: c.first_name || ""
  });
}

console.log(`List "${listName}": ${eligible.length} eligible recipients (${skipped} suppressed/duplicate/invalid skipped).`);

if (dryRun) {
  console.log("Dry run complete. Sample recipients:", eligible.slice(0, 5).map((r) => r.email).join(", "));
  process.exit(0);
}

const baseHtml = fs.readFileSync(path.resolve(file), "utf8");
let sentCount = 0;
let failCount = 0;

for (const recipient of eligible) {
  const personalized = baseHtml
    .replace(/\{\{first_name\}\}/g, recipient.firstName || "Friend")
    .replace(/\{\{unsubscribe_url\}\}/g, `mailto:Ursula@Focus-RealEstate.com?subject=${encodeURIComponent("Unsubscribe " + recipient.email)}`);
  try {
    await sendMailjetEmail({ to: recipient.email, subject, html: personalized });
    sentCount++;
  } catch (err) {
    failCount++;
    console.error(`Failed for ${recipient.email}: ${err.message}`);
  }
}

console.log(`Campaign send complete: ${sentCount} sent, ${failCount} failed.`);
