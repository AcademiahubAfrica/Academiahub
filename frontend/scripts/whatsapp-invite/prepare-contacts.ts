/*
 * Turns the user export (name,email) into a CSV that Resend's contact import
 * accepts (email,first_name), for the WhatsApp Community invite Broadcast.
 *
 *   npx tsx scripts/whatsapp-invite/prepare-contacts.ts [--in <path>] [--out <path>]
 *
 * Prints counts only. Never logs names or email addresses.
 */
import fs from "node:fs";
import path from "node:path";

const REPO_ROOT = path.resolve(__dirname, "../../..");
const DEFAULT_IN = path.join(REPO_ROOT, "AcademiaHub.User.csv");
const DEFAULT_OUT = path.join(__dirname, "out", "contacts.csv");

const HONORIFICS = new Set([
  "dr", "prof", "mr", "mrs", "ms", "miss", "engr", "rev", "pastor", "barr",
]);
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
// A leading = + - @ makes spreadsheet apps evaluate the cell as a formula.
const FORMULA_PREFIX = /^[=+\-@]/;

function argValue(flag: string): string | undefined {
  const i = process.argv.indexOf(flag);
  return i === -1 ? undefined : process.argv[i + 1];
}

/** Minimal RFC 4180 parser: quoted fields, doubled quotes, commas and newlines inside quotes. */
function parseCsv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  const text = input.replace(/^﻿/, "");

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.trim() !== ""));
}

function quote(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

/**
 * "DR. ADA OBI" -> "Ada"; returns "" when nothing usable remains.
 *
 * A comma means "Surname, Given names" ("Obi, Ada Ngozi" -> "Ada") only when
 * two or more words follow it. Otherwise it is probably not a person's name
 * ("Marine Sciences, UNILAG") and the greeting falls back to "friend".
 */
function firstNameFrom(fullName: string): { firstName: string; skippedHonorific: boolean } {
  let name = fullName.trim();
  if (name.includes(",")) {
    const given = name.slice(name.indexOf(",") + 1).trim();
    if (given.split(/\s+/).filter(Boolean).length < 2) {
      return { firstName: "", skippedHonorific: false };
    }
    name = given;
  }
  const words = name.split(/\s+/).filter(Boolean);
  let skippedHonorific = false;
  if (words.length > 1 && HONORIFICS.has(words[0].replace(/\.$/, "").toLowerCase())) {
    words.shift();
    skippedHonorific = true;
  }
  let word = words[0] ?? "";
  if (FORMULA_PREFIX.test(word)) return { firstName: "", skippedHonorific };
  if (word.length > 1 && word === word.toUpperCase() && word !== word.toLowerCase()) {
    word = word.toLowerCase();
  }
  const firstName = word.charAt(0).toUpperCase() + word.slice(1);
  return { firstName, skippedHonorific };
}

function main() {
  const inPath = path.resolve(argValue("--in") ?? DEFAULT_IN);
  const outPath = path.resolve(argValue("--out") ?? DEFAULT_OUT);

  if (!fs.existsSync(inPath)) {
    console.error(`Input file not found: ${inPath}`);
    process.exit(1);
  }

  const [header, ...records] = parseCsv(fs.readFileSync(inPath, "utf8"));
  const columns = header.map((h) => h.trim().toLowerCase());
  const nameCol = columns.indexOf("name");
  const emailCol = columns.indexOf("email");
  if (emailCol === -1) {
    console.error(`No "email" column in the header (found: ${columns.join(", ")}).`);
    process.exit(1);
  }

  const seen = new Set<string>();
  const out: string[] = [["email", "first_name"].map(quote).join(",")];
  const counts = { read: records.length, written: 0, duplicates: 0, invalidEmail: 0, honorifics: 0, noFirstName: 0, rejoined: 0 };

  // An unquoted comma in a name ("Obi, Ada") splits the row into extra cells.
  // With the layout name,...,email (email last), the extras belong to the name.
  const canRejoin = nameCol !== -1 && nameCol < emailCol && emailCol === columns.length - 1;

  for (const raw of records) {
    let record = raw;
    const extra = raw.length - columns.length;
    if (extra > 0 && canRejoin) {
      record = [
        ...raw.slice(0, nameCol),
        raw.slice(nameCol, nameCol + extra + 1).join(","),
        ...raw.slice(nameCol + extra + 1),
      ];
      counts.rejoined++;
    }
    const email = (record[emailCol] ?? "").trim();
    if (!EMAIL_PATTERN.test(email)) {
      counts.invalidEmail++;
      continue;
    }
    const key = email.toLowerCase();
    if (seen.has(key)) {
      counts.duplicates++;
      continue;
    }
    seen.add(key);

    const { firstName, skippedHonorific } =
      nameCol === -1 ? { firstName: "", skippedHonorific: false } : firstNameFrom(record[nameCol] ?? "");
    if (skippedHonorific) counts.honorifics++;
    if (!firstName) counts.noFirstName++;

    out.push([email, firstName].map(quote).join(","));
    counts.written++;
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, out.join("\n") + "\n", "utf8");

  console.log(`Rows read:              ${counts.read}`);
  console.log(`Contacts written:       ${counts.written}`);
  console.log(`Duplicate emails:       ${counts.duplicates} (case-insensitive, first kept)`);
  console.log(`Invalid emails skipped: ${counts.invalidEmail}`);
  console.log(`Rows with unquoted comma in name (rejoined): ${counts.rejoined}`);
  console.log(`Honorifics skipped:     ${counts.honorifics}`);
  console.log(`No first name (greeted as "friend"): ${counts.noFirstName}`);
  console.log(`\nWrote ${path.relative(process.cwd(), outPath)}`);
  console.log("Next: Resend > Contacts > Import, map first_name, add them to a new Segment.");
}

main();
