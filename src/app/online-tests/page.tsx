import { pageMetadata } from "../seo";
import GuidePage from "../components/GuidePage";

// Online quizzes and tests, test day in detail. Every claim is what is built,
// as the Curriculate repo's CLAUDE.md §C records it: a different paper each
// (services/study/attempt.js drawSections), marked as handed in with written
// answers marked behind the grade (services/study/markLater.js), reviewed by
// itself after 24 hours (autoReview.js), the pause on leaving the screen and
// its growing wait (routes/study.js pauseFor, BLINK_MS), the answer guard
// (student-app utils/answerGuard.js), 👀 eyes warnings (services/study/eyes.js),
// reviews shut until every class has finished (reviewLocks, otherClassLocks),
// one sitting per student across class codes (otherClassRefusal), 🙋 Ask
// (services/study/ask.js), the calculator (shared/calculator.js), the Wi-Fi
// drop (student-app study/examOffline.js), IEP and top-up questions, the
// concept note (services/study/conceptNote.js) and the plans (PLAN_FOR).
// The page for studying and the whole picture is /study-and-test.

export const metadata = pageMetadata({
  path: "/online-tests",
  title: "Online quizzes and tests that mark themselves — and are hard to cheat on",
  description:
    "A Qrewzi quiz or test code gives every student a different paper, marks it the moment they hand it in, and stops the easy cheats: no copy and paste, the answer key never on the device, a pause and a record each time a student leaves the screen. Grades are provisional until you review them.",
  socialTitle: "Online tests that mark themselves, and are hard to cheat on",
  socialDescription:
    "A different paper for every student, marked as they hand it in. No copy and paste, a pause when they leave the screen, and the right answers kept shut until every class has written it.",
  keywords: [
    "online unit test with anti-cheating", "online test for students", "self-marking online quiz", "auto graded test for teachers",
    "online test that pauses when students leave the screen", "prevent cheating on online tests", "no copy paste test",
    "different test for each student", "online quiz for the classroom", "AI marking short answers", "online test accommodations for IEP",
    "make-up test code", "Edsby import", "test that works offline",
  ],
});

export default function OnlineTestsPage() {
  return (
    <GuidePage
      eyebrow="Online quizzes & tests"
      title="Online quizzes and tests that mark themselves — and are hard to cheat on."
      answer={[
        "Every Qrewzi set comes with a ✏️ quiz code and a 📝 test code. Students sit it on their own devices or the class's tablets. Every student gets a different paper drawn from the unit's question bank, marked the moment they hand it in — written answers by AI, against the unit — and the grade stays provisional until it's reviewed — by you, or by itself after 24 hours.",
        "It's built against cheating: no copy, cut or paste, the answer key never on the device, a pause and a record every time a student leaves the screen, one tap to warn a student whose eyes are wandering, and the right answers kept shut until every class has written it.",
      ]}
      note="On phones, tablets and Chromebooks. Students sign in with their name and a PIN — no email, no accounts, nothing to install."
      closingTitle="Make the test from the set you already have."
      stepsTitle="From the card to the gradebook."
      steps={[
        { emoji: "📝", name: "Press Test", body: "On the set's card. The invitation — the code, the link, how to sign in and the rules — is copied for your class post." },
        { emoji: "👁", name: "Preview it", body: "See the test as a student will, with every answer. Strike a question, or move it to practice." },
        { emoji: "🔐", name: "They sign in", body: "Their name and a four-digit PIN, a name code from your class list, or their Qrewzi name. Each student's clock starts when they begin." },
        { emoji: "📡", name: "Watch it live", body: "Every student's progress and pace, and whoever needs you — paused, away, a question waiting — at the top. Set an end time, or end it for everyone." },
        { emoji: "📊", name: "Review and export", body: "Grades come up as they hand in, provisional until you review them — or by themselves after 24 hours. The report comes by email, with the Edsby file." },
      ]}
      pointsTitle="Built against cheating — and for the student who's trying."
      points={[
        { emoji: "🔀", title: "A different paper each", body: "Drawn from the unit's question bank, the options shuffled, so the student beside them has other questions." },
        { emoji: "✂️", title: "No copy, cut or paste", body: "In any answer box — and a pasting keyboard or a typing robot is caught too." },
        { emoji: "⏸", title: "Leave the screen, and it pauses", body: "They write what happened, and the wait grows each time. You see every time, on the Live page and in the report; a blink under two seconds is overlooked." },
        { emoji: "👀", title: "Eyes on your own screen", body: "One tap on the Live page puts a warning on that student's screen, and every warning is on the report." },
        { emoji: "🔑", title: "Nothing to find", body: "The answer key never reaches the device, and \"See what I got wrong\" opens only once every class has finished — so no answers go down the hall." },
        { emoji: "1️⃣", title: "One sitting each", body: "Even when several classes write on different codes. Two names on one device are flagged for you." },
        { emoji: "🙋", title: "Help that isn't the answer", body: "A student can ask what a question means, and Qrewzi explains without giving it away. On maths, the 🧮 calculator gives one calculation — or as many as you allow." },
        { emoji: "♿", title: "Accommodations built in", body: "For a student marked IEP: fewer questions, a word bank to drag from, jot notes, half the essay target, answers built from points — and ⭐ top-up questions if they finish early." },
        { emoji: "📶", title: "A Wi-Fi drop doesn't stop it", body: "Answers wait on the device and go in order when the Wi-Fi is back, counted at the time they were handed in." },
        { emoji: "📝", title: "What to go over next", body: "The report names the concepts the class lost marks on, with \"Make sure you understand these concepts\" — a note ready to paste for students and families." },
      ]}
      faqTitle="Online tests, answered"
      faq={[
        { q: "How long is a test?", a: "A test is 50 minutes and a quiz 20, on each student's own clock from when they begin. The code is open for an hour from the first sign-in, or to the end time you set. In the last ten minutes a large countdown stays at the top of the screen." },
        { q: "What's on it?", a: "A quiz: five each of matching, multiple choice, true or false and fill in the blanks, on the unit's terms. A test adds short answers, an essay — their choice of two questions — and a group task as a bonus; a maths test has show-your-work problems and a word problem worked on paper." },
        { q: "Can students cheat by switching tabs?", a: "Leaving the screen pauses the test: the student writes what happened, and it carries on after a wait that grows each time — or at once when you unlock it. Every absence is recorded, and copying and pasting are off. Qrewzi can't see a second device on the desk, so the room still matters." },
        { q: "Can they copy from the student beside them?", a: "Each student gets a different paper with the options shuffled, and one tap on the Live page warns a student to keep their eyes on their own screen." },
        { q: "Can one class pass the answers to the next?", a: "Not from Qrewzi. No student sees the right answers until every class's code has closed, and a student sits the test once, whichever class's code they use." },
        { q: "Who marks the written answers?", a: "Matching, multiple choice and true or false are marked exactly. Fill-in near misses, short answers, the essay and the group task are marked by AI against the unit, with feedback. Anything it couldn't mark is shown to you and left out of the total, and you can change any mark." },
        { q: "What do students see?", a: "No marks while the test is under way. When they hand in, their grade, marked provisional, with a short summary; \"See what I got wrong\" once the test has closed for every class." },
        { q: "What if the Wi-Fi drops mid-test?", a: "They keep going. Every answer is kept on the device and sent when the Wi-Fi is back, and a part handed in offline counts at the time they pressed the button." },
        { q: "What about absent students?", a: "Make a make-up code for the students who missed it; each has their own clock from when they start, and you can reopen it if someone missed the window. A rewrite code works the same way, and their results join the test's own." },
        { q: "Does it work with Edsby?", a: "Yes. Each code's results download as an Edsby import file, and the emailed report carries the same file." },
        { q: "Which plan is it on?", a: "Quiz and test codes come with Pro. Every new account gets everything in Pro free for its first three months, no card needed." },
      ]}
      related={[
        { href: "/study-and-test", label: "Study & Test" },
        { href: "/gamified-studying", label: "Gamified studying" },
        { href: "/features#tests", label: "Every feature" },
      ]}
    />
  );
}
