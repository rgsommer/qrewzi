import Link from "next/link";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact Qrewzi",
  description:
    "Write to hello@qrewzi.com — a person reads every message. What to include when something went wrong in a game, and where to try the live demo or make a free account.",
  socialTitle: "Contact Qrewzi",
  socialDescription: "hello@qrewzi.com — a person reads every message.",
  keywords: ["contact Qrewzi", "Qrewzi email", "Qrewzi support", "Qrewzi help"],
});

// The address the app stores list as Qrewzi Teacher's support URL. There is
// no form: an email reaches a person, and a mail app keeps the thread.
const EMAIL = "hello@qrewzi.com";
const MAILTO = `mailto:${EMAIL}`;

// "Report a problem" opens the email already laid out with what we ask for
// below, so nobody has to remember it with a class waiting.
const REPORT_BODY = [
  "Room code (or the study, quiz or test code):",
  "When it happened (day and roughly what time):",
  "Device and browser (e.g. iPad with the Qrewzi app, Chromebook in Chrome):",
  "What happened, and what you expected:",
  "",
  "(A screenshot helps if you have one.)",
].join("\n");
const REPORT_MAILTO = `${MAILTO}?subject=${encodeURIComponent("Something went wrong in Qrewzi")}&body=${encodeURIComponent(REPORT_BODY)}`;
const DISTRICT_MAILTO = `${MAILTO}?subject=${encodeURIComponent("Qrewzi for our school or district")}`;

const INCLUDE: { label: string; detail: string }[] = [
  { label: "The code", detail: "The room code on the board, or the study, quiz or test code your students used." },
  { label: "When", detail: "The day and roughly what time — we can then find that game." },
  { label: "The device", detail: "Phone, iPad, Chromebook or computer, and whether it was the app or a browser." },
  { label: "What happened", detail: "What you saw and what you expected. A screenshot helps." },
];

export default function ContactPage() {
  return (
    <>
      <section className="section" style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(32px, 4vw, 56px)" }}>
        <div className="container" style={{ maxWidth: 780, textAlign: "center" }}>
          <div className="eyebrow">Contact</div>
          <h1 style={{ marginTop: 12 }}>Talk to a person.</h1>
          <p style={{ marginTop: 20, fontSize: 19, color: "var(--slate)", lineHeight: 1.5 }}>
            Questions, a game that misbehaved, an idea, or a school that wants Qrewzi &mdash; write to us. A person
            reads every message.
          </p>
          <a
            href={MAILTO}
            style={{
              display: "inline-block",
              marginTop: 26,
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(22px, 3.4vw, 34px)",
              letterSpacing: "-0.01em",
              color: "var(--coral)",
              overflowWrap: "anywhere",
            }}
          >
            {EMAIL}
          </a>
          <div style={{ marginTop: 26, display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <a href={MAILTO} className="btn btn-primary">Email us</a>
            <a href={REPORT_MAILTO} className="btn btn-secondary">Report a problem</a>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="card">
            <h2 style={{ fontSize: "clamp(22px, 2.6vw, 28px)" }}>Something went wrong? Tell us:</h2>
            <ul style={{ listStyle: "none", margin: "18px 0 0", padding: 0, display: "grid", gap: 14 }}>
              {INCLUDE.map((item) => (
                <li key={item.label} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 12, alignItems: "baseline" }}>
                  <span aria-hidden="true" style={{ color: "var(--coral)", fontWeight: 900 }}>✓</span>
                  <span style={{ fontSize: 16, color: "var(--slate)", lineHeight: 1.55 }}>
                    <b style={{ color: "var(--navy)" }}>{item.label}.</b> {item.detail}
                  </span>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: 18, fontSize: 15, color: "var(--slate)", lineHeight: 1.55 }}>
              <b style={{ color: "var(--navy)" }}>Report a problem</b> above opens an email with those lines ready to
              fill in. If you are writing from another address, tell us the one you sign in with. Please never send a
              password. Students can also send feedback from the 💬 button in the game; it reaches us with the details
              of their device.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1040 }}>
          <div className="contact-leads">
            <Lead icon="❓" title="Quick answers" body="Joining a game, room codes, the app or the browser.">
              <Link href="/support" style={{ fontWeight: 900 }}>Help and support →</Link>
            </Lead>
            <Lead icon="▶️" title="See it first" body="A live game on your screen in one click, no sign-up.">
              <a href="https://set.qrewzi.com/demo" style={{ fontWeight: 900 }}>Try the live demo →</a>
            </Lead>
            <Lead icon="🚀" title="Make your own" body="Your first three months are free, with no card needed.">
              <a href="https://set.qrewzi.com/signup" style={{ fontWeight: 900 }}>Join for free →</a>
            </Lead>
            <Lead icon="🏫" title="A school or district" body="Several teachers, or a whole district? Ask us about pricing.">
              <a href={DISTRICT_MAILTO} style={{ fontWeight: 900 }}>Ask about districts →</a>
            </Lead>
          </div>
          <p style={{ marginTop: 28, textAlign: "center", fontSize: 14.5, color: "var(--slate)", lineHeight: 1.6 }}>
            Students: get the app on <Link href="/app" style={{ fontWeight: 800 }}>the App Store or Google Play</Link>, or
            join at <a href="https://play.qrewzi.com" style={{ fontWeight: 800 }}>play.qrewzi.com</a>. To have your data
            deleted, see <Link href="/delete-data" style={{ fontWeight: 800 }}>Delete your data</Link>. Qrewzi is made in
            Hamilton, Ontario, Canada.
          </p>
        </div>
      </section>
    </>
  );
}

function Lead({ icon, title, body, children }: { icon: string; title: string; body: string; children: React.ReactNode }) {
  return (
    <div className="card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 6 }}>
      <div aria-hidden="true" style={{ fontSize: 26, lineHeight: 1 }}>{icon}</div>
      <h3 style={{ marginTop: 6, fontSize: 19 }}>{title}</h3>
      <p style={{ fontSize: 15, color: "var(--slate)", lineHeight: 1.5 }}>{body}</p>
      <div style={{ marginTop: "auto", paddingTop: 6, fontSize: 15 }}>{children}</div>
    </div>
  );
}
