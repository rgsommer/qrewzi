import { pageMetadata } from "../seo";
import GuidePage from "../components/GuidePage";

// Gamified studying: what keeps a student coming back to a Qrewzi study code.
// Every claim is what is built, as the Curriculate repo's CLAUDE.md §C records
// it: the gold jar (backend/services/study/jar.js; spent coins faded,
// student-app GoldJar.jsx), study pets (shared/pet.js — 26 kinds in six tiers,
// four pets each, health from scores and happiness from practice time,
// chores, stages, tricks, the shelter, wandering, the class pet in
// shared/classPet.js, the teacher's holiday pause), avatars and board names
// (shared/avatar.js, services/study/alias.js), partner games and their bonus
// (services/study/partner.js, partnerBonus.js), games the jar unlocks
// (shared/studyGames.js GAME_UNLOCKS), face-off runs (services/study/ghost.js),
// practice time and top studiers (services/study/practiceTime.js), three-week
// tournaments (shared/studyTournament.js), the teacher's hello
// (services/study/teacherWave.js) and messages (services/study/messages.js).
// Gold is never a mark; the study mark is (shared/studyMark.js).

export const metadata = pageMetadata({
  path: "/gamified-studying",
  title: "Gamified studying — gold, study pets and tournaments that keep students practising",
  description:
    "On a Qrewzi study code, good answers fill a jar of gold; the gold hatches pets students keep well by practising, buys avatar pieces and dark mode, and a three-week study tournament puts their practice on a board. Built on real practice: nothing for tapping, nothing while they're away from the screen.",
  socialTitle: "Studying they come back to: gold, pets and a tournament",
  socialDescription:
    "Good answers fill a jar of gold. Gold hatches a pet that stays well only while they practise. Start a three-week tournament, and see who practised and what it did for the test.",
  keywords: [
    "gamified studying", "gamified study app for students", "virtual pet for studying", "study pet app", "study tournament for students",
    "study competition for a class", "reward coins for good answers", "classroom reward system", "motivate students to study",
    "study game with classmates", "study with parents at home", "student avatar maker", "class pet game", "study streaks and leaderboard",
  ],
});

export default function GamifiedStudyingPage() {
  return (
    <GuidePage
      eyebrow="Gamified studying"
      title="Studying they come back to: gold, pets and a tournament."
      answer={[
        "Students practise more when practice gives something back. On a Qrewzi study code, every good answer drops gold into a jar. The gold buys jokes and riddles, avatar pieces, dark mode and an egg to hatch a pet — and the pet stays well only while they keep practising.",
        "It's built on real practice, not on tapping: coins come from answers marked right — more from better written ones — and a few small bonuses, like studying with someone again; a practice test stops earning once a student has been away from the screen for two minutes or more; and a tournament caps each day's points, so a marathon doesn't win it. You see who practised, for how long, and what it did for the test.",
      ]}
      primary={{ href: "https://set.qrewzi.com/signup", label: "Join for free" }}
      note="On phones, tablets and Chromebooks. Students sign in with their name and a PIN — no email, no accounts, nothing to install."
      closingTitle="Give out a study code. Watch the jar fill."
      stepsTitle="From a study code to a habit."
      steps={[
        { emoji: "📚", name: "Give out the study code", body: "Press 📚 Study on any set's card and paste the invitation into your class post. The practice questions are written from the set and fact-checked." },
        { emoji: "🪙", name: "Practice fills the jar", body: "Every right answer drops a coin; a written answer earns more the better it is. The questions they missed come back first next time." },
        { emoji: "🥚", name: "Hatch a pet", body: "Gold buys an egg, and what hatches is a surprise: 26 kinds in six tiers, from Common to Mythical, with the odds shown." },
        { emoji: "🏆", name: "Start a tournament", body: "On Study live, start a three-week study tournament. Students join in, and the board shows the standings by board name." },
        { emoji: "📊", name: "See it work", body: "Study live, the study report and the test's results show who practised, how much, and how the ones who studied did on the test." },
      ]}
      pointsTitle="What keeps them practising."
      points={[
        { emoji: "🪙", title: "A jar of gold", body: "One for every unit. It fills with every coin earned and still shows them once they're spent — faded — so a full jar says how much they practised." },
        { emoji: "🐾", title: "A pet that needs them", body: "Scores feed its health and practice time its happiness; on school days it wants water and a clean cage. It grows up over its first three weeks and learns a trick for every ten practice parts. Up to four pets each, in a Pet book." },
        { emoji: "🏫", title: "A class pet", body: "One for each class list, kept well by the whole class's practice each day, with no blame on anyone. It gets sleepy, never sick, and the class can bring it back." },
        { emoji: "🎨", title: "An avatar of their own", body: "Faces, skin tones, hair and head coverings free; hats, costumes and frames bought with gold from any unit. A new board name from lists of kind words, once a week." },
        { emoji: "🏆", title: "Three-week tournaments", body: "Points for practice time, for engagement and for scores, each capped a day, and more for studying across your subjects. A board for each grade, or one for everyone; the top three keep a trophy." },
        { emoji: "⏱", title: "Top studiers", body: "Each student sees their practice time against their grade's average, and the top three get 🥇🥈🥉, for the school year and for the current week." },
        { emoji: "👥", title: "Partner games", body: "Quick rounds with classmates on the same code, or with someone at home. A practice partner fills an empty seat, and studying with someone again after ten days earns bonus gold." },
        { emoji: "🎮", title: "Games the jar unlocks", body: "Connect Four, Tic-Tac-Toe and a quiz race open as a unit's jar fills — every turn a question from the unit. ⚔️ Face-off runs race a classmate's recorded time on the same question." },
        { emoji: "👋", title: "The teacher drops by", body: "Say hi from Study live to everyone studying, or let Qrewzi say it for you once a week, out of school hours. Students who wave back get red coins from you." },
      ]}
      faqTitle="Gamified studying, answered"
      faq={[
        { q: "Does gold count toward grades?", a: "No. Gold, pets, trophies and tournament points are never marks. What practice gives your gradebook is the study mark: each student's best practice test, or best practice quiz at 75%, plus a bonus for practice quizzes finished at 80% or better." },
        { q: "Can a student just tap through for gold?", a: "Coins come from answers marked right — more from better written ones — and a few small bonuses, like studying with someone again; nothing comes from tapping. A practice test stops earning once they've been away from the screen for two minutes or more, quizzes and tests drop no gold, and tournament points are capped each day." },
        { q: "What happens to a pet that isn't looked after?", a: "A day with no practice costs it. After three hungry days in a row it wanders to the yard of a classmate who practised that day, until a practice part brings it home. If its health runs out it goes to the pet shelter to get better — it never dies — and a classmate can give it a new home. Over a holiday, you can pause the pets." },
        { q: "Do students see each other's names?", a: "No. On the class board, in tournaments, partner games, face-off runs and messages, classmates appear by a board name like Swift Otter, never a real name. You see the real names." },
        { q: "Can students message each other?", a: "Only if you turn messages on. Then they can message classmates on the same study code by board name, at a gold a word; every message is checked before it's sent, and you can read every one." },
        { q: "Do they need an account?", a: "No email or account: a name and a four-digit PIN. A 🔑 Qrewzi name, like otter117, carries their avatar and gold from one class to the next." },
        { q: "Which plan is it on?", a: "It all comes with study codes, on the Plus plan. Every new account gets everything free for its first three months, no card needed." },
      ]}
      related={[
        { href: "/study-and-test", label: "Study & Test" },
        { href: "/online-tests", label: "Online tests that mark themselves" },
        { href: "/features#rewards", label: "Every feature" },
      ]}
    />
  );
}
