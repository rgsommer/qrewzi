import Link from "next/link";
import { pageMetadata } from "../seo";
import Faq, { type FaqItem } from "../components/Faq";
import { GAME_MODES, BUILDER } from "../components/gameModes";

export const metadata = pageMetadata({
  path: "/game-modes",
  title: "Game modes — Qrewzers, Raiders, Duels, Face-off, Solo Arena, or let students choose",
  description:
    "Five ways to play a Qrewzi set — Qrewzers (station to station), Raiders (mystery boxes), Duels (1-on-1), Face-off (the whole room in two sides, with special rounds like Connect Four, Tug of war and a Wager round) and Solo Arena — or Choose your way: one room code, each student picks how to play, one report.",
  socialTitle: "Five ways to play one set of questions — or let students pick",
  socialDescription:
    "Teams station to station, teams raiding mystery boxes, every player 1-on-1, the whole room in two sides on the projector, or everyone at their own seat. Or one room code, and each student chooses how to play.",
  keywords: [
    "classroom game modes", "1v1 classroom quiz game", "mystery box classroom game", "station rotation game",
    "team quiz game", "classroom duel game", "whole class face-off game", "solo quiz game for the classroom",
    "Connect Four review game", "buzzer quiz game for the classroom", "classroom building game", "classroom trophies",
    "Kahoot alternative", "Blooket alternative", "let students choose how to play", "classroom game with student choice",
    "Tug of war review game", "classroom wager game", "differentiated classroom game",
  ],
});

/* How each mode plays, as the server runs it (backend/socket/*.js in the
   Curriculate repo): Qrewzers is the default route, Raiders the Mystery
   Box route (mysteryBoxEngine.js), Duels the 1-on-1 rounds (duelRounds.js,
   duelKinds.js), Face-off the rounds off the projector (faceoffSeries.js,
   faceoffConnectFour.js) and Solo Arena every device one player
   (soloArena.js, trophies.js). */
const DETAIL: Record<string, { lead: string; steps: string[]; bestFor: string; extra?: string }> = {
  troopers: {
    lead: "The main game, and the place to start.",
    steps: [
      "A team of a few players shares one phone, tablet or Chromebook and names itself when it joins.",
      "The device sends the team to a coloured station. They scan its QR code and the task opens.",
      "Done, and they're sent on to the next — through the whole set in order.",
      "The projector keeps the live leaderboard and shows where every team is.",
    ],
    bestFor: "A lesson review, a whole class period, a class's first game.",
    extra: "Builder can be added. Students on phones of their own are grouped in threes for each task, the turn going round fairly — or let teams form at the stations.",
  },
  raiders: {
    lead: "Teams choose their own route.",
    steps: [
      "Each team gets a grid of mystery boxes, in its own shuffled layout. Every box hides a task.",
      "Stars on a box hint at what it's worth. Open one, play its task, come back and pick the next.",
      "Some are VS boxes that challenge another team head-to-head — worth the most to a team that takes them on early.",
      "One clock runs for the whole room.",
    ],
    bestFor: "A class that knows the game and likes choosing; review where the order doesn't matter.",
    extra: "Builder can be added.",
  },
  duels: {
    lead: "Everyone plays, one on one.",
    steps: [
      "Every device is one player, so each player needs a device of their own.",
      "Every player is paired with someone they've met least, and the pair is sent to a station.",
      "When both have scanned, they play one of five games on questions new to both: a quiz race, where the first right answer takes each question; Connect Four or Tic-Tac-Toe, where every piece is a right answer; a buzz race — buzz in, the clock stops, type the answer; or Brain Blitz head to head, the same clues against one minute.",
      "The games go round so every player meets each one, rarely the same one twice running, and every duel is worth the same points. You tick which games the room plays.",
      "The moment a duel ends, its players are paired again with whoever is free — nobody waits for the rest of the room. An opponent who isn't at the station a minute after the invite loses that duel by default. You set the questions per duel, and can re-pair everyone at any time.",
    ],
    bestFor: "A room where everyone has a device, and a set with plenty of questions.",
    extra:
      "The questions come from the set itself: multiple choice and true/false as they are, and flashcards, matching pairs, buzzer clues, what-am-I's and short answers turned into a choice of four. A game the set can't play — the buzz race needs terms to type, say — is left out of the rotation, and the live page says why.",
  },
  faceoff: {
    lead: "The whole room at once.",
    steps: [
      "No tasks are handed out: the game is rounds of face-offs, played off the projector.",
      "At Start the room splits into two sides — Red on the left of the screen, Blue on the right — balanced by players, not teams. A team that joins later goes to the smaller side.",
      "Each round is a few rapid questions from the set. Every device answers, and the side with the bigger share of its devices right takes the question. Every right answer earns +1, and the first right on each side +2 more.",
      "Between the quiz rounds come special rounds: Connect Four, Tic-Tac-Toe, TapDance, Tug of war, a Buzzer showdown, a Wager round, King of the Hill, Race to tap and Time Thieves, plus a bonus round where the room picks its own sides. You tick the ones you like, and they take turns from game to game.",
      "Best of five, first side to three — or, with an end time, as many rounds as fit, the last ending on it.",
    ],
    bestFor: "Review where you want every player answering every question, and a room with a projector.",
    extra:
      "A set needs 20 questions Face-off can use, and no question is asked twice in a game. For a set that's short, Qrewzi can write more from the set's own content, each one fact-checked. Pause, Next round and End are on the live page, and a watch link puts the projector screen on another TV if you're playing from more than one place. The report grades each device on its questions.",
  },
  choose: {
    lead: "Every student picks how they play.",
    steps: [
      "Pick Choose your way on the live page and tick the ways on offer: Qrewzers, Solo Arena, Face-off, Duels. Students all use the one room code.",
      "Typing the code shows the ways as big buttons. Some students go round the QR codes, some sit and face off, some duel, some play on their own — all on the same set.",
      "Each way is played exactly as it is on its own, with its own leaderboard. The projector shows the code and a board for each way, and follows Face-off once it's under way.",
      "When you end the game, every way's teams and answers come together into one report, one email and one Edsby file — with each row saying how that student played.",
    ],
    bestFor: "A class where students like different kinds of play, on the same content.",
    extra: "Face-off and Duels need two devices to start; a student who picked one without a partner is told why and offered the other ways. Builder isn't part of this mode.",
  },
  arena: {
    lead: "Everyone at their own seat.",
    steps: [
      "Every device is one player, at their own seat. Players type their name — or, with your class list, tap it.",
      "Everyone plays the set in order, at their own pace, on screen. Nothing to scan.",
      "Tasks one seated player can't do — acting, speaking aloud, a camera, running between stations — are left out for that game, and the live page says which. A spoken debate is played as a typed chat debate, moderated by Qrewzi.",
      "🔥 Best Streak and 💡 Deep Thinker are trophies that change hands as players outdo each other, with 100 points that move with them.",
    ],
    bestFor: "A room where everyone has a device: a review a few days before a test, where every student answers every question themselves.",
    extra: "Builder can be added — a build for each player — and the face-off once a game still comes, answered from their seats.",
  },
};

const FAQ: FaqItem[] = [
  {
    q: "Which mode should we start with?",
    a: "Qrewzers. It's the main game — teams go through the set in order — so it's the simplest to run the first time. Raiders suits a class that knows the game and likes choosing its route; Duels and Solo Arena suit a room where everyone has a device of their own; Face-off suits a review where you want the whole room answering at once. And if your students like different kinds of play, Choose your way lets each one pick on the same room code.",
  },
  {
    q: "What is Choose your way?",
    a: "A mode where students type one room code and pick how they want to play — Qrewzers, Solo Arena, Face-off or Duels, whichever you tick. Everyone is on the same set, each way runs as it does alone, and when you end the game the scores of every way come together into one report.",
  },
  {
    q: "Does every player need their own device?",
    a: "For Qrewzers, Raiders and Face-off, no: a team of a few players shares one phone, tablet or Chromebook. For Duels and Solo Arena, yes — every device is one player.",
  },
  {
    q: "Can any set be played as Duels?",
    a: "Any set with at least 9 questions a duel can use. Escape rooms, quests, prayer times, chapter introductions, and party, event and fun-night sets aren't offered as Duels, and the live page says why when a set can't be duelled.",
  },
  {
    q: "Can any set be played as Face-off?",
    a: "Any set with 20 questions Face-off can use. Under the greyed Face-off button, a set that's short offers to write more from its own content; each is fact-checked, and one the checker doubts is dropped.",
  },
  {
    q: "What happens with an odd number of players in Duels?",
    a: "Three play one duel together — a quiz race, a buzz race or Brain Blitz, never a board game. A player whose opponent isn't at the station a minute after the invite wins that duel by default, and anyone who joins part-way through is paired as soon as someone is free.",
  },
  {
    q: "What does Solo Arena leave out?",
    a: "The tasks one player at a seat can't do: acting and miming, speaking aloud, photos, and the ones that need running between stations. The live page lists them before you start. Tasks a player can do alone — Connect Four against the computer, Tic-Tac-Toe, TapDance — stay in.",
  },
  {
    q: "Do duel points, trophies and bonuses count toward grades?",
    a: "No. Duel points, face-off and house-showdown bonuses, the trophies, Catch Qrew, FlipOut's cards and the Master Builder award go on the leaderboard. The grades in your report come from the tasks themselves — a FlipOut is marked on its right answers.",
  },
  {
    q: "Can I add Builder to Duels or Face-off?",
    a: "No — Builder is an add-on to Qrewzers, Raiders and Solo Arena, where tasks are played and a build grows with them. Duels and Face-off hand out no tasks.",
  },
];

export default function GameModesPage() {
  return (
    <>
      {/* ============================ HERO ============================ */}
      <section className="section" style={{ paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(32px, 4vw, 56px)" }}>
        <div className="container" style={{ maxWidth: 880, textAlign: "center" }}>
          <div className="eyebrow">Game modes</div>
          <h1 style={{ marginTop: 12 }}>Five ways to play.<br />One set of questions.</h1>
          <p style={{ marginTop: 24, fontSize: 20, color: "var(--slate)", lineHeight: 1.5, maxWidth: "58ch", marginLeft: "auto", marginRight: "auto" }}>
            A Qrewzi set can be played more than one way. Pick the mode on the live page
            before you press Start — the projector and every device show its name, so a class
            learns them: <em>&ldquo;we&rsquo;re playing Raiders today.&rdquo;</em>
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
            {GAME_MODES.map((m) => (
              <a key={m.id} href={`#${m.id}`} className="pill" style={{ fontSize: 13, padding: "8px 14px" }}>
                <span aria-hidden="true">{m.emoji}</span> {m.name}
              </a>
            ))}
            <a href="#choose" className="pill" style={{ fontSize: 13, padding: "8px 14px" }}>
              <span aria-hidden="true">🎛️</span> Choose your way
            </a>
            <a href="#builder" className="pill" style={{ fontSize: 13, padding: "8px 14px", background: "var(--cream-shade)" }}>
              <span aria-hidden="true">{BUILDER.emoji}</span> + {BUILDER.name}
            </a>
          </div>
        </div>
      </section>

      {/* ============================ THE MODES ============================ */}
      <section className="section-tight" style={{ background: "#fff", borderTop: "2px solid var(--navy)", borderBottom: "2px solid var(--navy)" }}>
        <div className="container" style={{ display: "grid", gap: 24 }}>
          {GAME_MODES.map((m) => {
            const d = DETAIL[m.id];
            return (
              <article key={m.id} id={m.id} className="card" style={{ scrollMarginTop: 90 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
                  <span aria-hidden="true" style={{ fontSize: 40, lineHeight: 1 }}>{m.emoji}</span>
                  <h2 style={{ fontSize: "clamp(26px, 3vw, 34px)" }}>{m.name}</h2>
                  <span style={{ color: "var(--coral)", fontWeight: 900 }}>{d.lead}</span>
                </div>
                <p style={{ marginTop: 10, fontSize: 18, fontWeight: 700, color: "var(--navy)" }}>{m.blurb}</p>
                <ol style={{ marginTop: 14, paddingLeft: 22, color: "var(--slate)", fontSize: 16, lineHeight: 1.6, display: "grid", gap: 6 }}>
                  {d.steps.map((s) => <li key={s}>{s}</li>)}
                </ol>
                {d.extra && <p style={{ marginTop: 12, color: "var(--slate)", fontSize: 15 }}>{d.extra}</p>}
                <p style={{ marginTop: 12, fontSize: 15, color: "var(--navy)" }}>
                  <strong>Best for:</strong> {d.bestFor}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* ============================ CHOOSE YOUR WAY ============================ */}
      <section id="choose" className="section-tight" style={{ scrollMarginTop: 70 }}>
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="eyebrow" style={{ textAlign: "center" }}>One more way</div>
          <h2 style={{ textAlign: "center", marginTop: 12 }}>
            <span aria-hidden="true">🎛️</span> Choose your way: one code, every student&rsquo;s pick.
          </h2>
          <p style={{ marginTop: 16, fontSize: 17, color: "var(--slate)", textAlign: "center", maxWidth: "62ch", marginLeft: "auto", marginRight: "auto" }}>
            {DETAIL.choose.lead} {DETAIL.choose.steps[1]}
          </p>
          <ol style={{ marginTop: 18, paddingLeft: 22, color: "var(--slate)", fontSize: 16, lineHeight: 1.6, display: "grid", gap: 6, maxWidth: "70ch", marginLeft: "auto", marginRight: "auto" }}>
            {[0, 2, 3].map((i) => <li key={i}>{DETAIL.choose.steps[i]}</li>)}
          </ol>
          <p style={{ marginTop: 12, color: "var(--slate)", fontSize: 15, textAlign: "center" }}>{DETAIL.choose.extra}</p>
        </div>
      </section>

      {/* ============================ FACE-OFF ROUNDS ============================ */}
      <section id="faceoff-rounds" className="section-tight" style={{ background: "#fff", borderTop: "2px solid var(--navy)", borderBottom: "2px solid var(--navy)", scrollMarginTop: 70 }}>
        <div className="container" style={{ maxWidth: 1000 }}>
          <div className="eyebrow" style={{ textAlign: "center" }}>Inside Face-off</div>
          <h2 style={{ textAlign: "center", marginTop: 12 }}>Special rounds between the questions.</h2>
          <p style={{ marginTop: 16, fontSize: 17, color: "var(--slate)", textAlign: "center", maxWidth: "62ch", marginLeft: "auto", marginRight: "auto" }}>
            Each has its own screen on the projector and on every device. You tick the ones you want, and the ones a game has room for take turns from game to game.
          </p>
          <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <Card title="🔴 Connect Four" body="One device a side picks the true statement of two; a right pick drops a piece. The other side can answer in secret and steal a piece. Four in a row wins." />
            <Card title="❌ Tic-Tac-Toe" body="The same turns on a three-by-three board." />
            <Card title="🕺 TapDance" body="Four statements on every device, one true. One pick, and it's final." />
            <Card title="🪢 Tug of war" body="Right answers pull the flag across the rope; quicker ones pull harder." />
            <Card title="⚡ Buzzer showdown" body="One device a side. First to buzz and type the answer takes it; a wrong answer lets the other steal." />
            <Card title="💰 Wager round" body="Each side votes a bet of one to three before every question. It comes last, and winning it counts as two round wins." />
            <Card title="👑 King of the Hill" body="Every device its own question at once, over five waves. The side on the summit takes a crown." />
            <Card title="⚡ Race to tap" body="Two from each side race to tap the right answer. A wrong tap puts that player out for the question." />
            <Card title="⏳ Time Thieves" body="Two clocks, each side its own questions. Get most of a question right to steal seconds from the other clock." />
            <Card title="🔀 Pick your side" body="A bonus round with sides the room picks, like Cat lovers and Dog lovers, for that round only." />
          </div>
          <p style={{ marginTop: 24, textAlign: "center", color: "var(--slate)" }}>
            More in <Link href="/face-off" style={{ fontWeight: 900 }}>Face-off, round by round →</Link>
          </p>
        </div>
      </section>

      {/* ============================ BUILDER ============================ */}
      <section id="builder" className="section-tight" style={{ background: "var(--butter)", scrollMarginTop: 70 }}>
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="eyebrow" style={{ color: "var(--navy)", textAlign: "center" }}>The add-on</div>
          <h2 style={{ textAlign: "center", marginTop: 12 }}>
            <span aria-hidden="true">{BUILDER.emoji}</span> Builder: every answer adds a layer.
          </h2>
          <p style={{ marginTop: 16, fontSize: 17, color: "var(--navy)", textAlign: "center", maxWidth: "62ch", marginLeft: "auto", marginRight: "auto" }}>
            Switch Builder on for Qrewzers, Raiders or Solo Arena and each team — or each player — builds something as it plays.
          </p>
          <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <Card title="Pick a build" body="A house, castle, rocket, Noah's Ark, ship, lighthouse, bridge, church or treehouse — the team's choice, until the first block goes on." />
            <Card title="Build it in gold" body="Every finished task adds the next layer, in a material that says how it went: gold, stone, brick, wood or straw." />
            <Card title="Shore up the weak spots" body="Tap a weak layer to play that task again. The better material stays, and the team carries on where it was." />
            <Card title="Master Builder" body="The mightiest build holds the Master Builder award and its points — until another build beats it. The projector shows every team's build." />
            <Card title="Finished by the end" body="A task a team gets past still lays a layer — a skipped one is straw — so every team ends the set with its whole build standing." />
            <Card title="Defend the village" body="Now and then a tornado, a dragon, a flood or a meteor shower heads for the builds. Every device gets the same quick question; if enough of the room gets it right, the shield holds and every team earns a bonus. If not, nothing is lost." />
            <Card title="Crocodiles!" body="Now and then crocodiles creep out of the river toward the village. Every layer drops village coins, and any team can spend them to push a croc back, or fence it back into the river. One that reaches the village bites the top layer off the builds of the teams that didn't help." />
          </div>
        </div>
      </section>

      {/* ============================ IN ANY MODE ============================ */}
      <section className="section-tight">
        <div className="container">
          <div className="eyebrow" style={{ textAlign: "center" }}>Mid-game surprises</div>
          <h2 style={{ textAlign: "center", marginTop: 12, marginBottom: 32 }}>Moments that wake the room up.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <Card title="⚔️ The face-off, once a game" body="In Qrewzers and Solo Arena the whole room splits into two sides for a few rapid questions on the projector — everyone answers, the side with more right takes each one, and faster right answers earn extra. It comes on its own: around halfway, or before teams head out to other rooms. Or choose Face-off as the mode and play a whole game of them." />
            <Card title="🏆 Trophies" body="🔥 Best Streak for the longest run of right answers, 💡 Deep Thinker for the best written answers, and 🏰 Master Builder in Builder. Each is held by one team, with its points, until another beats it." />
            <Card title="🪑 Musical Chairs" body="At the station cards, the whole room to the middle, the music plays — and stops. A question on every screen, each answer a station colour: run and scan your answer's card. Wrong, or the last of the right ones, and you're out. Last team standing wins." />
            <Card title="🏠 House showdown" body="The room plays in groups, or in your school's houses. Fire a showdown and one question goes to every device at once; the house with the biggest share right earns every one of its teams a bonus." />
            <Card title="🦊 Catch Qrew" body="Qrew the fox pops up on the players' screens for a few seconds, and the first team to tap it scores. A team busy drawing, miming or moving isn't pulled away to chase it." />
            <Card title="🃏 FlipOut" body="Nine cards face down — on the projector when everyone's in one room, or on each team's device. Every three right answers earn a flip, and a wrong one knocks one off. Under a card: points, a clue, a layer on the build, a steal, a freeze, the hot potato, Qrew let loose …" />
          </div>
          <p style={{ marginTop: 28, textAlign: "center", color: "var(--slate)" }}>
            See <Link href="/features">every feature</Link>, or how a{" "}
            <Link href="/trivia-night">trivia night</Link> and an <Link href="/escape-rooms">escape room</Link> play.
          </p>
        </div>
      </section>

      <Faq items={FAQ} title="Game modes, answered" />

      {/* ============================ CTA ============================ */}
      <section className="section" style={{ background: "var(--navy)", color: "var(--cream)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: 720 }}>
          <h2 style={{ color: "var(--cream)" }}>Try a mode on your own class.</h2>
          <p style={{ marginTop: 16, fontSize: 17, color: "var(--cream)", opacity: 0.9 }}>
            Open the live demo and scan in with your phone, or make an account — your first three months are free.
          </p>
          <div style={{ marginTop: 28, display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <a href="https://set.qrewzi.com/demo" target="_blank" rel="noopener" className="btn btn-primary">Try it live →</a>
            <a href="https://set.qrewzi.com/signup" className="btn btn-ghost" style={{ color: "var(--cream)", borderColor: "var(--cream)" }}>
              Join for free
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <div className="card">
      <h3 style={{ fontSize: 18 }}>{title}</h3>
      <p style={{ marginTop: 8, color: "var(--slate)", fontSize: 15 }}>{body}</p>
    </div>
  );
}
