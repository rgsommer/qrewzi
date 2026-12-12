import Link from "next/link";
import Faq, { type FaqItem } from "../components/Faq";

/**
 * /escape-rooms — the Qrewzi escape-room feature page.
 *
 * The point: nobody else can run six themed escape rooms, one per team,
 * in the same physical classroom, in 45 minutes. Breakout EDU is one
 * $150 kit per team; printable kits are generic and shipped frozen. Our
 * escape rooms are AI-generated from any lesson, in any theme the
 * teacher types, in 90 seconds — and a generated room is a mystery that
 * plays fair (the Curriculate repo's CLAUDE.md §E "A generated escape room
 * is a fair-play mystery" and §G13): suspects, evidence that clears each
 * innocent, locks opened with the evidence, and a charge that must be proved.
 * Every claim below is one the product does; the classroom example is the
 * water-cycle case in backend/tests/escape-mystery-fixtures.mjs.
 *
 * Primary CTA is the live demo (set.qrewzi.com/demo — Treasure Island
 * right now, no login needed). Secondary CTA is the free sign-up.
 */
// The questions teachers ask about classroom escape rooms, answered from
// what this page already says — shown here and given to search engines as
// FAQPage data (components/Faq).
const ESCAPE_FAQ: FaqItem[] = [
  { q: "How long does it take to make a classroom escape room?", a: "About ninety seconds. Type the lesson and a theme — Halloween, Treasure Island, anything — and press Generate. Qrewzi writes a case from your unit: suspects drawn from the lesson, evidence at every station, and locks that open with the evidence." },
  { q: "Can several teams play at once in one classroom?", a: "Yes. Teams of up to six race each other, each on its own case, in the same classroom, while the projector keeps score. Or the whole class works one case together." },
  { q: "Do I need to print anything or buy a kit?", a: "There's no kit to buy. Teams walk to the 8 Qrewzi station cards — the same cards on your walls work for every game — or play on screen. For pencil work, print a case notebook for each team: the suspects to weigh, a timeline to fill in, and the mazes and cipher wheel to work on paper." },
  { q: "Can students just guess who did it?", a: "Guessing doesn't pay. The last lock takes the name — and in the ready-made mysteries, how and when it was done — and a wrong charge shuts it for three minutes without saying which part was wrong. The case board never crosses anyone off for them: they cross suspects off themselves." },
  { q: "How many rooms do I need for a big group?", a: "Type the number of players on the escape room's card and Qrewzi says. With each team its own map, every team's places are on the usual slips, spread so no two teams crowd one slip: 24 players make four teams and can play in one room; 30 need two rooms; across four rooms no slip is shared at all." },
  { q: "Can a team share one device?", a: "Yes. Three names on one tablet are a group of three: one holds the device, and the others fill in the case notebook and work the paper puzzles." },
  { q: "What devices do students need?", a: "Any phone, tablet or Chromebook, in the Qrewzi app or a browser. Students join with a room code — no accounts." },
  { q: "Is it a Breakout EDU alternative?", a: "Yes. Instead of one physical kit per team, every lesson can be an escape room in any theme, and every team gets its own." },
  { q: "Can I try one before signing up?", a: "Yes. The live demo opens a ready-made room with a room code and QR — no sign-up needed." },
];

export default function EscapeRoomsPage() {
  return (
    <>
      {/* ============================ HERO ============================ */}
      <section
        className="section"
        style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(32px, 4vw, 56px)" }}
      >
        <div className="container" style={{ maxWidth: 920, textAlign: "center" }}>
          <div className="eyebrow">Escape rooms</div>
          <h1 style={{ marginTop: 12 }}>
            Six teams. One classroom.<br />
            Six different escape rooms.<br />
            Forty-five minutes.
          </h1>
          <p
            style={{
              marginTop: 24,
              fontSize: 20,
              color: "var(--slate)",
              lineHeight: 1.5,
              maxWidth: "60ch",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Type the lesson. Type the theme — <strong>Halloween</strong>,{" "}
            <strong>Treasure Island</strong>, <strong>Reformation Day</strong>, anything.
            Click <strong>Generate</strong>. Ninety seconds later your class has a
            case to crack, built from your curriculum: suspects, evidence at every
            station, locks that open with the evidence, and one name to prove at the
            end. The projector keeps score. The case board lives on their devices.
          </p>

          <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <a
              href="https://set.qrewzi.com/demo?mode=escape"
              target="_blank"
              rel="noopener"
              className="btn btn-primary"
            >
              Try the live demo now →
            </a>
            <a href="https://set.qrewzi.com/signup" className="btn btn-secondary">
              Join for free
            </a>
          </div>
          <p style={{ marginTop: 18, fontSize: 13, color: "var(--slate)" }}>
            No sign-up. The demo opens the GameMaster projector with a room code and QR. Students scan to join.
          </p>
        </div>
      </section>

      {/* ============================ THE PROBLEM ============================ */}
      <section
        className="section-tight"
        style={{ background: "#fff", borderTop: "2px solid var(--navy)", borderBottom: "2px solid var(--navy)" }}
      >
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="eyebrow" style={{ textAlign: "center" }}>Why this is a thing</div>
          <h2 style={{ textAlign: "center", marginTop: 12, marginBottom: 40 }}>
            Classroom escape rooms used to mean choosing one of three bad options.
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 18,
            }}
          >
            <Problem
              who="Buy a kit"
              body="$150+ per physical Breakout EDU box, fixed puzzles, one team at a time. 24 kids = six kits = $900+ of plastic locks you store in a cupboard."
            />
            <Problem
              who="Print a kit"
              body="Generic Lock-Paper-Scissors templates. Puzzles are riddles, not curriculum. You spend an evening adapting it to the topic you actually teach."
            />
            <Problem
              who="Build it yourself"
              body="Google Slides, Forms, lots of conditional logic, and three weekends you don't have. The one teacher who nails it gets Instagram-famous. Nobody else can copy it."
            />
          </div>

          <p
            style={{
              marginTop: 36,
              fontSize: 18,
              color: "var(--navy)",
              fontWeight: 700,
              textAlign: "center",
              lineHeight: 1.5,
            }}
          >
            With Qrewzi, every lesson can be an escape room, in any theme, and six teams can play in parallel on their own devices. 90 seconds of teacher time. No kit to buy.
          </p>
        </div>
      </section>

      {/* ============================ HOW IT WORKS ============================ */}
      <section className="section">
        <div className="container">
          <div className="eyebrow" style={{ textAlign: "center" }}>Three steps</div>
          <h2 style={{ textAlign: "center", marginTop: 12, marginBottom: 48 }}>
            From "what should we play?" to a running room.
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 32,
            }}
          >
            <Step
              n={1}
              title="Describe the lesson"
              body="One line — 'fractions for grade 4' or 'Civil War for grade 7'. Add key vocabulary if you have it."
            />
            <Step
              n={2}
              title="Pick the theme"
              body="Tick the 🔐 Make this an escape room box. The field pre-fills with the season (Halloween in late Oct, Christmas in Dec, Easter around Resurrection Sunday). Change it to anything."
            />
            <Step
              n={3}
              title="Run the room"
              body="The projector shows the room code and QR. Teams scan in, everyone says they're ready, and the case begins for all of them at once. Every device carries the case board; the projector shows every team's way out."
            />
          </div>
        </div>
      </section>

      {/* ============================ ANATOMY OF A ROOM ============================ */}
      <section
        className="section-tight"
        style={{ background: "var(--butter)" }}
      >
        <div className="container" style={{ maxWidth: 980 }}>
          <div className="eyebrow" style={{ textAlign: "center", color: "var(--navy)" }}>Anatomy of a room</div>
          <h2 style={{ textAlign: "center", marginTop: 12, marginBottom: 32 }}>
            Evidence → Locks → The case board → The charge.
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 18,
            }}
          >
            <Piece
              glyph="🧩"
              name="Evidence"
              body="Earned at the stations, where every task is still a task on the lesson. A timeline, a note, a photo, a page of the textbook: each piece clears a suspect or points at the one who did it."
            />
            <Piece
              glyph="🔒"
              name="Locks"
              body="Opened with the evidence: a day to put in order, a cipher wheel, a maze that draws a letter, a peg board, a symbol key, a locked drawer. Each holds the piece the next one needs."
            />
            <Piece
              glyph="📋"
              name="The case board"
              body="On every device: each lock, what it needs and where that comes from, and the suspects — crossed off by the players themselves, never by the game."
            />
            <Piece
              glyph="⚖️"
              name="The charge"
              body="The last lock takes one name. A wrong suspect is never called 'close', and a wrong charge shuts it for three minutes — guessing doesn't pay."
            />
          </div>

          <div
            style={{
              marginTop: 32,
              padding: 24,
              borderRadius: 16,
              background: "#fff",
              border: "2px solid var(--navy)",
            }}
          >
            <div className="eyebrow" style={{ color: "var(--coral)", marginBottom: 8 }}>Example — grade 5, the water cycle: &ldquo;The Case of the Vanishing Puddle&rdquo;</div>
            <div style={{ fontSize: 15, color: "var(--navy)", lineHeight: 1.65 }}>
              <strong>The question:</strong> who emptied the playground puddle? The suspects are the water cycle itself — Evaporation, Condensation, Precipitation, Runoff and Infiltration, each with a motive, an alibi and a statement.<br />
              <strong>The evidence:</strong> the weather station&apos;s report, the caretaker&apos;s notes, the class&apos;s own surface test and a photo of a cold juice bottle each clear a suspect; page 42 of the science book catches one in a lie.<br />
              <strong>The locks:</strong> the caretaker&apos;s cupboard (put the day in order), the science cabinet (turn the cipher wheel), the weather box (the word for the playground&apos;s surface) — each holding the next piece.<br />
              <strong>The charge:</strong> the one name the evidence doesn&apos;t clear.
            </div>
          </div>
        </div>
      </section>

      {/* ============================ MYSTERIES THAT PLAY FAIR ============================ */}
      <section id="mysteries" className="section" style={{ scrollMarginTop: 70 }}>
        <div className="container">
          <div className="eyebrow" style={{ textAlign: "center" }}>A case to crack</div>
          <h2 style={{ textAlign: "center", marginTop: 12, marginBottom: 16 }}>
            Mysteries that make them think — and talk.
          </h2>
          <p style={{ textAlign: "center", color: "var(--slate)", maxWidth: "64ch", margin: "0 auto 36px", lineHeight: 1.55 }}>
            Qrewzi writes the case before it writes a station, and checks it plays fair: every innocent can be cleared
            by evidence the teams are given, and the one who did it is caught by it. Below grade 7 it&apos;s never violent —
            a theft, a sabotage, a lost object — a class never gets a murder, and adults get a whodunit.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <Diff title="⚖️ Prove it" body="In the ready-made mysteries the charge asks how and when as well as who — all three must be right. A wrong charge shuts the last lock for three minutes and never says which part was wrong." />
            <Diff title="📋 Cross off your own suspects" body="The case board never crosses anyone off for them. Each group keeps its own crosses on the shared board; a suspect is struck out when every group agrees, and a split is lit up to talk through." />
            <Diff title="✏️ Pencil and paper" body="Print a case notebook for each team: the suspects to weigh, a timeline to fill in, the places and the locks — and the mazes, the peg board and a cut-out cipher wheel worked on paper. The phone takes only the answer." />
            <Diff title="🗣️ Screens that make them talk" body="When phones are grouped, the ones not in play each hold a clue only that phone has — a note to unfold, a card to turn, a sketch to search — so the group has to say it out loud." />
            <Diff title="🔍 Things to examine" body="A book opened at its ribbon, dice to roll, a stopped clock, a letter held to the candle, writing read in a mirror, a torn photo to piece together, a drawer that takes the key from another station." />
            <Diff title="📖 Everyone starts together" body="Nothing is dealt until every device says it's ready. The case opens a chapter at a time: each chapter's stations are shared out among the groups, and opening its locks brings the next one to every device." />
            <Diff title="⏳ Hints that watch the clock" body="With an end time set, Qrewzi watches each team's pace. Falling behind, they're told which lock to work on next and what it still needs; near the end and still far off, a letter of the answer or a missing piece lands in the satchel. You can switch it off." />
            <Diff title="🧭 A tour, and a word at every lock" body="The first time a device plays an escape room, a short tour points out the satchel, the locks, the case board and the hints. Every lock opened — on any phone — says what it held and what to work out now." />
            <Diff title="🏠 One case, or teams racing" body="Eight or fewer work one case together; a bigger group races in teams of up to six, each its own case. The opening briefing says which, how many teams, and who is on yours." />
            <Diff title="🗺️ Places, or each team its own map" body="A small group can print the case's places — the Study, the Card Table — on its 8 cards. A big one uses the usual Qrewzi slips, any number of rooms: each team's phones say which slip is which of its places, spread so no two teams crowd one slip." />
            <Diff title="👥 How many rooms?" body="Type how many are coming and Qrewzi says: 24 players make four teams of six and can play in one room; 30 need at least two; four rooms give every team slips of its own." />
          </div>
        </div>
      </section>

      {/* ============================ READY-MADE ROOMS ============================ */}
      <section className="section">
        <div className="container">
          <div className="eyebrow" style={{ textAlign: "center" }}>Ready-made rooms</div>
          <h2 style={{ textAlign: "center", marginTop: 12, marginBottom: 16 }}>
            Six rooms to launch today.
          </h2>
          <p style={{ textAlign: "center", color: "var(--slate)", maxWidth: "62ch", margin: "0 auto 36px", lineHeight: 1.55 }}>
            Real puzzles with real artifacts — letters, maps, ledgers, ciphers, a theatre programme — and every lock checked so the answer can be worked out from what the team is shown. Launch one from Quick Start, or copy it into your sets and make it your own.
            For adults, there are two murder mysteries too — <Link href="/murder-mystery-party">for a party or a group night →</Link>
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            <Diff title="📜 The Confederation Dispatch Box" body="History · grade 8. A locked dispatch box from the Confederation conferences turns up in a Charlottetown attic. Open its four document cases with the clerk's own papers, then the box, before the museum van is back." />
            <Diff title="🔬 Lockdown at the Cell Lab" body="Science · grade 8. A power surge has locked the biology lab and the freezer of cell samples is warming up. Open the four lab drawers, then the freezer, before the samples spoil." />
            <Diff title="⛵ The Voyage to Rome" body="Bible · grade 6. The ship sails from Malta at first light and Luke's sea chest must be aboard. Open its four compartments — the steersman's box, the chart case, the centurion's order — then the chest." />
            <Diff title="🕰️ The Clockmaker's Workshop" body="Math · grade 5. Locked in the clockmaker's workshop with the door key in his strongbox: open four tool drawers to find the code before the cuckoo clock strikes noon." />
            <Diff title="🎭 Opening Night: Romeo and Juliet" body="English · grade 9. Forty minutes to curtain and the director has locked the prop trunks and the costume chest. Open all four trunks, then the chest, before the house lights go down." />
            <Diff title="✈️ Gate 52: The Captain's Flight Bag" body="Geography · grade 9. The flight to Vancouver can't leave without the flight plan locked in the captain's bag. Open its four pockets, then the bag, before boarding closes." />
          </div>
        </div>
      </section>

      {/* ============================ WHY QREWZI ============================ */}
      <section className="section">
        <div className="container">
          <div className="eyebrow" style={{ textAlign: "center" }}>What makes it work</div>
          <h2 style={{ textAlign: "center", marginTop: 12, marginBottom: 40 }}>
            The things nobody else packages together.
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 16,
            }}
          >
            <Diff
              title="Parallel teams, same room"
              body="Six teams of four each in their own escape room, in the same classroom, on their own devices. No $900 of plastic kits. No rotation."
            />
            <Diff
              title="Curriculum is the puzzle"
              body="The hint on Luther's padlock is 'simplify 12/16', not a cryptogram. Teachers can count the time toward learning, not toward puzzle-solving."
            />
            <Diff
              title="Any theme, any lesson"
              body="Type Halloween, Treasure Island, Mars Colony, Reformation Day. Lock titles, keys, fragment narratives and task prompts all read as the same fiction."
            />
            <Diff
              title="Seasonally pre-filled"
              body="Open the generator the week of a holiday and the theme is already there — Reformation Day in late October, Nativity in December, Resurrection in spring."
            />
            <Diff
              title="Reports anyway"
              body="The escape room runs on the same gradebook pipeline as any Qrewzi game. The session ends → parent-ready recap, Bloom's coverage, per-student grades."
            />
            <Diff
              title="The chests stay in view"
              body="Five chests sit across the top of every device the whole game, so a team always knows it's in an escape room and what's left. Tap a chest to see what it needs and which task gives it."
            />
            <Diff
              title="A hint when they're stuck"
              body="Each team can call for a hint — three to a room, each a little stronger than the last, for a small cost in points. You see every call, and can approve it, write your own, or send one unasked — and Qrewzi sends one of its own when a team falls behind the clock."
            />
            <Diff
              title="Next to no prep"
              body="90 seconds in the generator. No kit, no plastic locks arriving by post: the station cards on your walls work for every game, and the case notebooks are there if you want pencil work."
            />
          </div>
        </div>
      </section>

      {/* ============================ CTA ============================ */}
      <section className="section" style={{ background: "var(--navy)", color: "var(--cream)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: 720 }}>
          <h2 style={{ color: "var(--cream)" }}>Open the demo. Scan the QR with your phone.</h2>
          <p style={{ marginTop: 16, fontSize: 17, color: "var(--cream)", opacity: 0.9 }}>
            No sign-up. The demo plays Treasure Island: you&apos;ll see what a classroom sees — the projector, the chests on every device, and the way out at the end.
          </p>
          <div style={{ marginTop: 28, display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <a
              href="https://set.qrewzi.com/demo?mode=escape"
              target="_blank"
              rel="noopener"
              className="btn btn-primary"
            >
              Try the live demo →
            </a>
            <a href="https://set.qrewzi.com/signup" className="btn btn-ghost" style={{ color: "var(--cream)", borderColor: "var(--cream)" }}>
              Join for free
            </a>
          </div>
          <p style={{ marginTop: 28, fontSize: 15, color: "var(--cream)", opacity: 0.85 }}>
            Not an escape-room day? The same lesson plays as{" "}
            <Link href="/game-modes" style={{ color: "var(--butter)" }}>Qrewzers, Raiders or Duels</Link>, or try a{" "}
            <Link href="/trivia-night" style={{ color: "var(--butter)" }}>trivia night</Link>.{" "}
            <Link href="/features" style={{ color: "var(--butter)" }}>Every feature →</Link>
          </p>
        </div>
      </section>
      <Faq items={ESCAPE_FAQ} title="Classroom escape rooms, answered" />
    </>
  );
}

/* ---------- local components ---------- */

function Problem({ who, body }: { who: string; body: string }) {
  return (
    <div className="card">
      <div className="eyebrow" style={{ color: "var(--coral)" }}>{who}</div>
      <p style={{ marginTop: 12, color: "var(--slate)", fontSize: 15, lineHeight: 1.6 }}>{body}</p>
    </div>
  );
}

function Step({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <div>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 40,
          height: 40,
          borderRadius: "50%",
          background: "var(--coral)",
          color: "var(--cream)",
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: 18,
        }}
      >
        {n}
      </div>
      <h3 style={{ marginTop: 16 }}>{title}</h3>
      <p style={{ marginTop: 10, color: "var(--slate)" }}>{body}</p>
    </div>
  );
}

function Piece({ glyph, name, body }: { glyph: string; name: string; body: string }) {
  return (
    <div
      style={{
        padding: 20,
        borderRadius: 16,
        background: "var(--cream-shade)",
        border: "2px solid var(--navy)",
      }}
    >
      <div style={{ fontSize: 28 }} aria-hidden="true">{glyph}</div>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, marginTop: 8, color: "var(--navy)" }}>
        {name}
      </div>
      <p style={{ marginTop: 8, fontSize: 14, color: "var(--slate)", lineHeight: 1.5 }}>{body}</p>
    </div>
  );
}

function Diff({ title, body }: { title: string; body: string }) {
  return (
    <div className="card">
      <h3 style={{ fontSize: 18 }}>{title}</h3>
      <p style={{ marginTop: 8, color: "var(--slate)", fontSize: 15 }}>{body}</p>
    </div>
  );
}
