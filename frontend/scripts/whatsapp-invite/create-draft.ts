/*
 * Renders the WhatsApp Community invite and creates it as a DRAFT Broadcast in
 * Resend. It never sends: review, test and send from the Resend dashboard.
 *
 *   npx tsx scripts/whatsapp-invite/create-draft.ts --segment <segment-id> [--name <name>] [--html-out <path>]
 *   npx tsx scripts/whatsapp-invite/create-draft.ts --html-out <path>   (dry run, no API call)
 */
import fs from "node:fs";
import path from "node:path";
import { config } from "dotenv";
import { Resend } from "resend";
import { render } from "@react-email/render";
import {
  WhatsAppCommunityInvite,
  WHATSAPP_INVITE_URL,
  SUBJECT,
  PREVIEW_TEXT,
} from "../../emails/whatsapp-community-invite";

const FROM = "AcademiaHub Africa <hello@mail.academiahubafrica.org>";
const REPLY_TO = "support@mail.academiahubafrica.org";

function argValue(flag: string): string | undefined {
  const i = process.argv.indexOf(flag);
  return i === -1 ? undefined : process.argv[i + 1];
}

async function main() {
  const segmentId = argValue("--segment");
  const name = argValue("--name") ?? "WhatsApp Community Invite";
  const htmlOut = argValue("--html-out");

  if (!segmentId && !htmlOut) {
    console.error("Usage: create-draft.ts --segment <segment-id> [--name <name>] [--html-out <path>]");
    process.exit(1);
  }

  if (!WHATSAPP_INVITE_URL.startsWith("https://chat.whatsapp.com/")) {
    console.error(`WHATSAPP_INVITE_URL doesn't look like a WhatsApp invite link: ${WHATSAPP_INVITE_URL}`);
    process.exit(1);
  }

  const html = await render(WhatsAppCommunityInvite({}));
  const text = await render(WhatsAppCommunityInvite({}), { plainText: true });

  if (htmlOut) {
    fs.writeFileSync(path.resolve(htmlOut), html, "utf8");
    console.log(`Rendered HTML written to ${path.resolve(htmlOut)}`);
  }
  if (!segmentId) return;

  config({ path: path.resolve(__dirname, "../../.env"), quiet: true });
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set (expected in frontend/.env).");
    process.exit(1);
  }

  const resend = new Resend(apiKey);
  // No `send` flag: Resend keeps the broadcast as a draft.
  const { data, error } = await resend.broadcasts.create({
    segmentId,
    name,
    from: FROM,
    replyTo: REPLY_TO,
    subject: SUBJECT,
    previewText: PREVIEW_TEXT,
    html,
    text,
  });

  if (error) {
    console.error(`Resend rejected the draft: ${error.message}`);
    process.exit(1);
  }

  console.log(`Draft broadcast created: ${data?.id}`);
  console.log("Next: open it in Resend > Broadcasts, send a test, adjust the preview text, then send or schedule.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
