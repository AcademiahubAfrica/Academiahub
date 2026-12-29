import {
  Body,
  Button,
  Container,
  Font,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Section,
  Text,
} from "@react-email/components";

/*
 * WhatsApp Community invite, sent as a Resend Broadcast (see
 * scripts/whatsapp-invite/create-draft.ts).
 *
 * The {{{...}}} strings are Resend Broadcast placeholders, filled in per
 * contact at send time. React does not escape braces or pipes, so they reach
 * the HTML intact.
 *
 * Colours, type and radii come from the site's design tokens in
 * app/globals.css, inlined as hex because email clients support neither CSS
 * variables nor oklch.
 */

export const WHATSAPP_INVITE_URL =
  "https://chat.whatsapp.com/F1BwsbtHVSfJGRewfimVl5";
export const SUBJECT = "Introducing the AcademiaHub Africa WhatsApp Community!";
export const PREVIEW_TEXT =
  "Connect with students, lecturers and researchers across Africa. Join today.";
// Postal address shown in the footer (expected in non-transactional mail).
// The footer line only renders when this is non-empty.
export const ORG_ADDRESS =
  "76 Mobolaji Bank Anthony way, Lagos, Ikeja, Lagos";

const PRODUCTION_URL = "https://academiahubafrica.org";

// Design tokens (app/globals.css)
const PRIMARY = "#1E3A8A"; // --color-primary-500
const PRIMARY_400 = "#6275AD"; // --color-primary-400
const PRIMARY_100 = "#E8EBF3"; // --color-primary-100
const PRIMARY_DARKER = "#0B1430"; // --color-primary-darker
const GRADIENT_END = "#080F24"; // landing/JoinUs.tsx
const ACCENT = "#FFD700"; // --color-accent-normal
const GRAY_900 = "#111827";
const GRAY_700 = "#374151";
const FONT_STACK =
  "'IBM Plex Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif"; // --font-primary
// Rounded corners degrade to square in Windows Outlook, which ignores
// border-radius. That is an acceptable look, so there is no VML fallback.
const RADIUS = "10px"; // --radius
const BUTTON_RADIUS = "8px"; // button rounded-md
// IBM Plex Sans (Latin) from Google Fonts. It is a variable font, so one file
// covers all three weights.
const IBM_PLEX_SANS_WOFF2 =
  "https://fonts.gstatic.com/s/ibmplexsans/v23/zYXzKVElMYYaJe8bpLHnCwDKr932-G7dytD-Dmu1syxeKYY.woff2";
const FONT_WEIGHTS = [400, 500, 600] as const;

interface WhatsAppCommunityInviteProps {
  /** Origin the banner image is served from. Not NEXTAUTH_URL: a local render would embed localhost. */
  baseUrl?: string;
}

export function WhatsAppCommunityInvite({
  baseUrl = PRODUCTION_URL,
}: WhatsAppCommunityInviteProps) {
  const bannerUrl = `${baseUrl.replace(/\/+$/, "")}/assets/images/email/whatsapp-community-invite.png`;

  return (
    <Html lang="en">
      <Head>
        {/*
          @font-face in a <style> block instead of a <link>: Gmail, Outlook and
          Yahoo strip <link>. Clients that support web fonts (Apple Mail, iOS,
          Outlook for Mac, Samsung, Thunderbird) load IBM Plex Sans; the rest
          use the Helvetica/Arial stack. <Font> also sets mso-font-alt so
          Windows Outlook doesn't fall back to Times New Roman.
        */}
        {FONT_WEIGHTS.map((weight) => (
          <Font
            key={weight}
            fontFamily="IBM Plex Sans"
            fallbackFontFamily={["Helvetica", "Arial", "sans-serif"]}
            webFont={{ url: IBM_PLEX_SANS_WOFF2, format: "woff2" }}
            fontWeight={weight}
            fontStyle="normal"
          />
        ))}
      </Head>
      <Body style={body}>
        <Container style={card}>
          <Img
            src={bannerUrl}
            alt="You're invited: join the AcademiaHub Africa WhatsApp Community"
            width="600"
            style={banner}
          />

          <Section style={content}>
            <Text style={greeting}>
              {"Dear {{{contact.first_name|friend}}},"}
            </Text>

            <Heading as="h1" style={headline}>
              A Stronger Academic Community Starts With You!
            </Heading>
            <Hr style={accentRule} />

            <Text style={paragraph}>
              At AcademiaHub Africa, we believe that learning, growth, and
              meaningful opportunities thrive when people connect.
            </Text>
            <Text style={paragraph}>
              That is why we are excited to announce the launch of the
              AcademiaHub Africa WhatsApp Community — a dedicated space designed
              to bring students, lecturers, researchers and academic enthusiasts
              closer together.
            </Text>
            <Text style={paragraph}>
              Through this community, you can connect, collaborate, learn and
              discover opportunities.
            </Text>
            <Text style={paragraph}>
              We are also creating dedicated spaces for focused conversations,
              including Book Clubs, History Discussions and Research Works &amp;
              Projects, making it easier to connect around your interests.
            </Text>
            <Text style={emphasis}>
              Your academic journey should never happen in isolation.
            </Text>
            <Text style={paragraph}>
              Be part of a growing community where ideas meet opportunities,
              connections inspire growth, and knowledge creates impact.
            </Text>
          </Section>

          <Section style={ctaBand}>
            <Text style={ctaTitle}>
              Join the AcademiaHub Africa WhatsApp Community today!
            </Text>
            <Button href={WHATSAPP_INVITE_URL} style={button}>
              Join the Community
            </Button>
            <Text style={ctaFallback}>
              Or open this link:{" "}
              <Link href={WHATSAPP_INVITE_URL} style={ctaFallbackLink}>
                {WHATSAPP_INVITE_URL.replace(/^https:\/\//, "")}
              </Link>
            </Text>
          </Section>

          <Section style={content}>
            <Text style={paragraph}>
              We look forward to connecting, learning, and growing with you!
            </Text>
            <Text style={signOff}>
              Warm regards,
              <br />
              The AcademiaHub Africa Team
            </Text>
            <Text style={tagline}>Learn. Earn. Grow.</Text>
          </Section>

          <Section style={footer}>
            <Hr style={divider} />
            <Text style={footerText}>
              You&apos;re receiving this because you have an AcademiaHub Africa
              account.{" "}
              <Link href="{{{RESEND_UNSUBSCRIBE_URL}}}" style={footerLink}>
                Unsubscribe
              </Link>
            </Text>
            {ORG_ADDRESS ? <Text style={footerText}>{ORG_ADDRESS}</Text> : null}
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default WhatsAppCommunityInvite;

const body: React.CSSProperties = {
  margin: 0,
  padding: "32px 12px",
  backgroundColor: PRIMARY_100,
  fontFamily: FONT_STACK,
};

const card: React.CSSProperties = {
  maxWidth: "600px",
  margin: "0 auto",
  backgroundColor: "#ffffff",
  borderRadius: RADIUS,
};

// No `overflow: hidden` on the card to clip the banner: the image rounds its
// own top corners instead. No CSS `height` either (Yahoo strips it) and no
// height attribute, so the image keeps its aspect ratio as the width shrinks.
const banner: React.CSSProperties = {
  display: "block",
  width: "100%",
  maxWidth: "600px",
  border: 0,
  borderRadius: `${RADIUS} ${RADIUS} 0 0`,
};

const content: React.CSSProperties = {
  padding: "32px 40px 8px",
};

const greeting: React.CSSProperties = {
  margin: "0 0 20px",
  fontSize: "16px",
  lineHeight: "160%",
  color: GRAY_900,
};

const headline: React.CSSProperties = {
  margin: 0,
  fontSize: "26px",
  fontWeight: 600,
  lineHeight: "130%",
  color: PRIMARY,
};

const accentRule: React.CSSProperties = {
  width: "56px",
  margin: "16px 0 24px",
  border: "none",
  borderTop: `4px solid ${ACCENT}`,
};

const paragraph: React.CSSProperties = {
  margin: "0 0 16px",
  fontSize: "16px",
  lineHeight: "160%",
  color: GRAY_700,
};

const emphasis: React.CSSProperties = {
  ...paragraph,
  fontWeight: 500,
  color: PRIMARY,
};

const ctaBand: React.CSSProperties = {
  margin: "16px 0 8px",
  padding: "32px 40px",
  textAlign: "center",
  backgroundColor: PRIMARY_DARKER,
  backgroundImage: `linear-gradient(to right, ${PRIMARY}, ${GRADIENT_END})`,
};

const ctaTitle: React.CSSProperties = {
  margin: "0 0 20px",
  fontSize: "20px",
  fontWeight: 600,
  lineHeight: "130%",
  color: "#ffffff",
};

const button: React.CSSProperties = {
  display: "inline-block",
  padding: "12px 32px",
  backgroundColor: "#ffffff",
  color: PRIMARY,
  borderRadius: BUTTON_RADIUS,
  fontSize: "16px",
  fontWeight: 500,
  lineHeight: "130%",
  textDecoration: "none",
};

const ctaFallback: React.CSSProperties = {
  margin: "16px 0 0",
  fontSize: "13px",
  lineHeight: "150%",
  color: PRIMARY_100,
};

const ctaFallbackLink: React.CSSProperties = {
  color: "#ffffff",
  textDecoration: "underline",
};

const signOff: React.CSSProperties = {
  ...paragraph,
  margin: "24px 0 4px",
  color: GRAY_900,
};

const tagline: React.CSSProperties = {
  margin: "0 0 24px",
  fontSize: "15px",
  fontWeight: 500,
  lineHeight: "130%",
  color: PRIMARY,
};

const footer: React.CSSProperties = {
  padding: "0 40px 32px",
};

const divider: React.CSSProperties = {
  margin: "0 0 20px",
  border: "none",
  borderTop: `1px solid ${PRIMARY_100}`,
};

const footerText: React.CSSProperties = {
  margin: "0 0 6px",
  fontSize: "12px",
  lineHeight: "150%",
  color: PRIMARY_400,
  textAlign: "center",
};

const footerLink: React.CSSProperties = {
  color: PRIMARY_400,
  textDecoration: "underline",
};
