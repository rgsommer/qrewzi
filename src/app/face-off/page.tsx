import { pageMetadata } from "../seo";
import GuidePage from "../components/GuidePage";

// Face-off: the whole room in two sides, played off the projector. Every
// claim is what is built, as the Curriculate repo's CLAUDE.md §G4 and §G5
// record it: the rounds and the table that places them (shared/faceoffRounds.js,
// shared/faceoffPlan.js), each round's engine (backend/socket/faceoff*.js),
// the rotation from game to game (rotationOrder), no question asked twice
// (shared/faceoffQuestions.js), the grade from the questions
// (reports/faceoffGrades.js) and the watch link (socket/watchLink.js).

export const metadata = pageMetadata({
  path: "/face-off",
  title: "Face-off — a whole-class review game on the projector, with ten kinds of round",
  description:
    "Qrewzi's Face-off splits the room into two sides for rounds on the projector: rapid quiz rounds, Connect Four, Tic-Tac-Toe, TapDance, Tug of war, a Buzzer showdown, a Wager round, King of the Hill, Race to tap and Time Thieves. Every device answers; the special rounds take turns from game to game.",
  socialTitle: "A whole-room game of face-offs, ten kinds of round",
  socialDescription:
    "Red against Blue on the projector. Rapid questions, Connect Four, Tug of war, a wager, a race to tap, two clocks to steal time from — every device answering, no question asked twice.",
  keywords: [
    "whole class review game", "classroom face-off game", "red vs blue classroom game", "projector review game",
    "classroom Connect Four review game", "classroom tug of war quiz", "class review game for a smartboard",
    "team vs team classroom quiz", "classroom game for the whole class at once", "Kahoot alternative", "Blooket alternative",
  ],
});

export default function FaceOffPage() {
  return (
    <GuidePage
      eyebrow="Face-off"
      title="The whole room in two sides — a review game on the projector."
      answer={[
        "Face-off is a Qrewzi game mode where nobody walks anywhere. The room splits into Red and Blue, balanced by the number of players, and the game is a run of rounds played off the projector. Every device answers; faster right answers earn extra.",
        "Most rounds are rapid questions from your set. Between them come special rounds: Connect Four, Tic-Tac-Toe, TapDance, Tug of war, a Buzzer showdown, a Wager round, King of the Hill, Race to tap and Time Thieves, plus a bonus round where the room picks its own sides. The special rounds take turns from game to game, so the same class doesn't meet the same few every time.",
      ]}
      stepsTitle="How a game of Face-off runs."
      steps={[
        { emoji: "🧭", name: "Choose Face-off", body: "On the live page, pick Face-off as the mode and tick the special rounds you'd like. A set needs 20 questions Face-off can use; a short set can have more written from its own content and fact-checked." },
        { emoji: "🔴🔵", name: "Two sides", body: "At Start the room splits into Red on the left of the screen and Blue on the right. A device that joins later goes to the smaller side. The projector also shows how to join late." },
        { emoji: "⚔️", name: "Rounds", body: "Quiz rounds, then the special rounds, each with its own screen on the projector and on every device. No question is asked twice in a game, in any form." },
        { emoji: "⏱", name: "As long as you've got", body: "Best of five with no end time. Set an end time and Qrewzi plans as many rounds as fit, the last one ending on it. Pause, Next round and End are on your live page." },
        { emoji: "📊", name: "A grade from the questions", body: "The report grades each device on its questions — right out of asked — with engagement counted as answered out of asked, and says what each round was made of." },
      ]}
      pointsTitle="The rounds."
      points={[
        { emoji: "⚔️", title: "Quiz rounds", body: "A few rapid questions. Every device answers once; the side with the bigger share of its devices right takes the question. Every right answer earns a point, and the first right on each side earns more." },
        { emoji: "🔴", title: "Connect Four", body: "One device a side, picked at random, chooses the true statement of two; a right pick drops a piece. The other side can answer in secret, and if the pick is wrong and they're right, they steal a piece and play twice. Four in a row takes the round." },
        { emoji: "❌", title: "Tic-Tac-Toe", body: "The same, on a three-by-three board: a right answer places a mark, and three in a row wins." },
        { emoji: "🕺", title: "TapDance", body: "Four statements land on every device at once and only one is true. One pick, and it's final — a wrong pick costs the side." },
        { emoji: "🪢", title: "Tug of war", body: "A rope across the projector and a flag in the middle. Right answers pull for your side, quicker ones pull harder; the first side to pull the flag past its line wins." },
        { emoji: "⚡", title: "Buzzer showdown", body: "One device from each side at a time. A clue goes up; the first to buzz and type the answer wins the point, and a wrong answer lets the other player steal it." },
        { emoji: "💰", title: "Wager round", body: "Before each question, each side votes a bet of one to three. Right wins the bet, wrong loses it. It comes last, and winning it counts as two round wins, so a side that is behind can still catch up." },
        { emoji: "👑", title: "King of the Hill", body: "Every device gets its own question at the same moment, over five waves. Right answers push your side up the hill, and the side on the summit takes a crown." },
        { emoji: "⚡", title: "Race to tap", body: "Two devices from each side race to tap the right answer. The first right tap wins it for its side; a wrong tap puts that player out for the question." },
        { emoji: "⏳", title: "Time Thieves", body: "Each side has a clock and its own questions. A team that gets most of a question right steals seconds from the other clock; a perfect response freezes its own. The first clock to reach nought loses." },
        { emoji: "🔀", title: "Pick your side", body: "A bonus round: the room picks between labels like Cat lovers and Dog lovers, and the sides apply to that one round only. It counts for no round win, so it never changes who is ahead." },
        { emoji: "📺", title: "From different places", body: "Playing from more than one home or room? A watch link puts the projector screen on another TV, read only, with no sign-in — and a switch changes the wording from \"gather on the left\" to \"wherever you are\"." },
      ]}
      faqTitle="Face-off, answered"
      faq={[
        { q: "Do students need their own device?", a: "No. A team of a few can share one phone, tablet or Chromebook. Every device answers, so more devices means more answers counted, but nobody needs one each." },
        { q: "Are all the special rounds in every game?", a: "No. Which ones a game has room for depends on its length, and the ones you've played longest ago come first, so they take turns from game to game. The live page lists the rounds this game will play and which wait for the next." },
        { q: "Can any set be played as Face-off?", a: "Any set with 20 questions Face-off can use. Under the greyed Face-off button, a set that is short offers to write more from its own content; each is fact-checked, and a question the checker doubts is dropped. A short set can also fill itself." },
        { q: "Is a question ever asked twice?", a: "No. A question is used once in a game, in any form — a quiz question, a Connect Four statement or a TapDance card — and when the questions run out the game ends instead of repeating. Where a set is short for the time, the live page says so before you start." },
        { q: "Does Face-off count toward grades?", a: "The report grades each device on its questions, right out of asked. Points, round wins and bonuses stay on the leaderboard and are never a mark." },
        { q: "Can I switch off a round I don't like?", a: "Yes. Each special round has its own tick under the Face-off options, remembered for next time." },
        { q: "Can it go together with other modes?", a: "Yes, two ways. In Qrewzers and Solo Arena a face-off comes once a game. And with Choose your way, each student picks how to play — Face-off among them — and the scores all come together in one report." },
      ]}
      related={[
        { href: "/game-modes", label: "All the game modes" },
        { href: "/review-games", label: "Review games for any unit" },
        { href: "/features", label: "Every feature" },
      ]}
      note="On phones, tablets and Chromebooks. Students join with a room code — no accounts, nothing to install. You need a projector or a big screen."
      closingTitle="Pick Face-off on your next review."
    />
  );
}
