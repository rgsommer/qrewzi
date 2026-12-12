import Link from "next/link";
import Wordmark from "./Wordmark";
import { PLAY_URL, APP_STORE_URL } from "./StoreBadges";

export default function SiteFooter() {
  return (
    <footer style={{ background: "var(--navy)", color: "var(--cream)", marginTop: 40 }}>
      <div
        className="container stack-sm"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 40,
          paddingTop: 64,
          paddingBottom: 40,
          alignItems: "start",
        }}
      >
        <div>
          <Wordmark height={40} markFill="var(--coral)" wordFill="var(--cream)" markHole="var(--navy)" />
          <p style={{ marginTop: 16, color: "var(--slate-soft)", maxWidth: 360, fontSize: 15 }}>
            The classroom game engine. Live, team-based, AI-generated lessons that get kids up
            on their feet. Made for K–12.
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 24,
            fontSize: 14,
          }}
        >
          <FooterCol title="Product">
            <FLink href="/how-it-works">How it works</FLink>
            <FLink href="/features">Features</FLink>
            <FLink href="/game-modes">Game modes</FLink>
            <FLink href="/trivia-night">Trivia nights</FLink>
            <FLink href="/escape-rooms">Escape rooms</FLink>
            <FLink href="/murder-mystery-party">Murder-mystery parties</FLink>
            <FLink href="/imagineit">ImagineIt outdoor hunts</FLink>
            <FLink href="/think-pair-share">Think-Pair-Share</FLink>
            <FLink href="/social-emotional-learning">SEL &amp; brain breaks</FLink>
            <FLink href="/youth-groups">Youth groups</FLink>
            <FLink href="/prayer">Prayer Rounds</FLink>
            <FLink href="/teams">For teams at work</FLink>
            <FLink href="/pricing">Pricing</FLink>
            <FLink href="https://set.qrewzi.com/signup">Join for free</FLink>
          </FooterCol>
          <FooterCol title="Student app">
            <FLink href="/app">Get the app</FLink>
            <FLink href={PLAY_URL}>Google Play</FLink>
            <FLink href={APP_STORE_URL}>App Store</FLink>
            <FLink href="https://play.qrewzi.com">Join in a browser</FLink>
          </FooterCol>
          <FooterCol title="Guides">
            <FLink href="/classroom-scavenger-hunt">Classroom scavenger hunt</FLink>
            <FLink href="/qr-code-scavenger-hunt">QR code scavenger hunt</FLink>
            <FLink href="/ai-scavenger-hunt-generator">AI scavenger hunt generator</FLink>
            <FLink href="/review-games">Review games</FLink>
            <FLink href="/study-and-test">Practice tests &amp; unit tests</FLink>
            <FLink href="/online-tests">Online tests that mark themselves</FLink>
            <FLink href="/gamified-studying">Gamified studying</FLink>
            <FLink href="/goosechase-alternative">Goosechase alternative</FLink>
            <FLink href="/kahoot-alternative">Kahoot alternative</FLink>
            <FLink href="/compare">How Qrewzi compares</FLink>
          </FooterCol>
          <FooterCol title="Company">
            <FLink href="/about">About</FLink>
            <FLink href="/support">Help</FLink>
            <FLink href="/contact">Contact</FLink>
          </FooterCol>
          <FooterCol title="Legal">
            <FLink href="/privacy">Privacy</FLink>
            <FLink href="/terms">Terms</FLink>
            <FLink href="/delete-data">Delete your data</FLink>
          </FooterCol>
        </div>
      </div>
      <div
        style={{
          borderTop: "1px solid rgba(254, 249, 240, 0.12)",
          padding: "20px 0",
          fontSize: 13,
          color: "var(--slate-soft)",
        }}
      >
        <div className="container" style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          {/* Who makes it, said once and quietly: Qrewzi is Curriculate's product. */}
          <div>
            © {new Date().getFullYear()} Qrewzi · by{" "}
            <a href="https://www.curriculate.net" style={{ color: "var(--slate-soft)", textDecoration: "underline", textUnderlineOffset: 2 }}>
              Curriculate
            </a>{" "}
            · Hamilton, ON
          </div>
          <div>Made for teachers · Made in Canada 🇨🇦</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div style={{ fontWeight: 900, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 12, color: "var(--butter)" }}>
        {title}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{children}</div>
    </div>
  );
}

function FLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  const style: React.CSSProperties = { color: "var(--cream)", fontWeight: 700 };
  return external ? (
    <a href={href} style={style}>{children}</a>
  ) : (
    <Link href={href} style={style}>{children}</Link>
  );
}
