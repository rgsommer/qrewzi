import Link from "next/link";
import { pageMetadata } from "../seo";
import AppStoreButtons from "../components/AppStoreButtons";

export const metadata = pageMetadata({
  path: "/app",
  title: "Get the Qrewzi app",
  description:
    "The free Qrewzi app for iPhone, iPad and Android: join your class's game with a room code and study for a quiz or a test. Or play at play.qrewzi.com in any browser.",
  socialTitle: "Get the Qrewzi app — free on iPhone, iPad and Android",
  socialDescription: "Join a game with a room code, scan the station cards, and study for a quiz or a test. No account needed.",
  keywords: ["Qrewzi app", "Qrewzi download", "Qrewzi App Store", "Qrewzi Google Play", "join a Qrewzi game"],
});

// The one address for downloading the student app: session reports, the
// players' "get the app" nudges and the old curriculate.net/app all point
// here, so a store link only ever changes in components/StoreBadges.tsx.
export default function AppPage() {
  return (
    <>
      <section className="section" style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(32px, 4vw, 56px)" }}>
        <div className="container" style={{ maxWidth: 780, textAlign: "center" }}>
          {/* The icon on the students' home screens: Qrew, the fox, inside the Q. */}
          <img
            src="/app-icon.png"
            alt="The Qrewzi app icon"
            width={112}
            height={112}
            style={{ width: 112, height: 112, margin: "0 auto", borderRadius: 26, boxShadow: "0 14px 32px rgba(11, 31, 58, 0.22)" }}
          />
          <div className="eyebrow" style={{ marginTop: 24 }}>Free for students</div>
          <h1 style={{ marginTop: 12 }}>Get the Qrewzi&nbsp;app</h1>
          <p style={{ marginTop: 20, fontSize: 19, color: "var(--slate)", lineHeight: 1.5, maxWidth: "52ch", marginLeft: "auto", marginRight: "auto" }}>
            Join your class&rsquo;s game with a room code, scan the station cards, and study for a quiz or a
            test &mdash; on an iPhone, iPad, or Android phone or tablet. No account needed.
          </p>

          <AppStoreButtons />

          <p style={{ marginTop: 26, fontSize: 15.5, color: "var(--slate)", lineHeight: 1.5 }}>
            On a Chromebook or a school laptop? Nothing to install &mdash;{" "}
            <a href="https://play.qrewzi.com" style={{ fontWeight: 800 }}>play at play.qrewzi.com</a> in the browser.
            It&rsquo;s the same game.
          </p>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div
            id="code"
            style={{
              border: "2px solid var(--navy)",
              borderRadius: 18,
              padding: "clamp(18px, 3vw, 26px)",
              background: "#fff",
            }}
          >
            <h2 style={{ fontSize: "clamp(22px, 3vw, 28px)" }}>🔑 Where&rsquo;s my code?</h2>
            <p style={{ marginTop: 10, fontSize: 16.5, color: "var(--slate)", lineHeight: 1.55 }}>
              Your teacher gives it to you. For a class game it&rsquo;s the short <b>room code</b> on the board or
              projector. For practice, it&rsquo;s a <b>study code</b> your teacher posts for your class (it looks like
              K7Q-MXR). Both go in the same box in the app.
            </p>
            <p style={{ marginTop: 10, fontSize: 16.5, color: "var(--slate)", lineHeight: 1.55 }}>
              <b>Already practising with Qrewzi?</b> You don&rsquo;t need the study code again. Go to{" "}
              <a href="https://play.qrewzi.com/study" style={{ fontWeight: 800 }}>play.qrewzi.com/study</a> and sign in
              with your Qrewzi name (like otter117), or your name and your PIN &mdash; your study sets are all there.
              The very first time, you sign in with the code your teacher gives you.
            </p>
            <p style={{ marginTop: 10, fontSize: 16.5, color: "var(--slate)", lineHeight: 1.55 }}>
              No code? Ask your teacher &mdash; only they have it. Just want to see what Qrewzi is like? Open{" "}
              <a href="https://play.qrewzi.com" style={{ fontWeight: 800 }}>play.qrewzi.com</a> and tap{" "}
              <b>Try a demo game</b>, no code needed.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 16 }}>
            <Use icon="🎮" title="Join a game">
              Your teacher or host puts a room code on the screen. Open the app, scan it or type it in, name your
              team and press Join Room.
            </Use>
            <Use icon="📚" title="Study for a quiz or test">
              Got a study code from your teacher? Type it in for practice tests with the same kinds of questions as
              the real one, a class board of personal bests, and a pot of gold to fill with good answers.
            </Use>
            <Use icon="🌐" title="Or use a browser">
              The app and <a href="https://play.qrewzi.com" style={{ fontWeight: 800 }}>play.qrewzi.com</a> are the
              same game. The app opens quicker and fills the screen; the browser suits devices that can&rsquo;t add
              apps.
            </Use>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div
            style={{
              background: "var(--navy)",
              color: "var(--cream)",
              borderRadius: 24,
              padding: "clamp(28px, 4vw, 44px)",
              textAlign: "center",
            }}
          >
            <div className="eyebrow" style={{ color: "var(--butter)" }}>Teachers and hosts</div>
            <h2 style={{ marginTop: 10, color: "var(--cream)" }}>No app to install.</h2>
            <p style={{ marginTop: 14, fontSize: 17, color: "var(--cream)", opacity: 0.9, lineHeight: 1.55, maxWidth: "56ch", marginLeft: "auto", marginRight: "auto" }}>
              You make and run your games at <b>set.qrewzi.com</b> in any browser, with the game up on the
              projector. Your students join from the app or the browser, whichever they have.
            </p>
            <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              <a href="https://set.qrewzi.com/signup" className="btn btn-primary">Join for free</a>
              <a
                href="https://set.qrewzi.com/demo"
                className="btn btn-secondary"
                style={{ color: "var(--cream)", borderColor: "var(--cream)" }}
              >
                Try the live demo →
              </a>
            </div>
            <p style={{ marginTop: 18, fontSize: 14, color: "var(--slate-soft)" }}>
              Already have an account? <a href="https://set.qrewzi.com/" style={{ color: "var(--butter)", fontWeight: 800 }}>Sign in</a>
            </p>
          </div>
          <p style={{ marginTop: 22, textAlign: "center", fontSize: 15, color: "var(--slate)" }}>
            Trouble with the app? See <Link href="/support" style={{ fontWeight: 800 }}>Help</Link> or{" "}
            <Link href="/contact" style={{ fontWeight: 800 }}>contact us</Link>.
          </p>
        </div>
      </section>
    </>
  );
}

function Use({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <div className="card" style={{ padding: 24 }}>
      <div aria-hidden="true" style={{ fontSize: 30, lineHeight: 1 }}>{icon}</div>
      <h3 style={{ marginTop: 12 }}>{title}</h3>
      <p style={{ marginTop: 8, fontSize: 15.5, color: "var(--slate)", lineHeight: 1.55 }}>{children}</p>
    </div>
  );
}
