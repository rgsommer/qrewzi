import { pageMetadata } from "../seo";
import GuidePage from "../components/GuidePage";

// Study & Test: a set's study, quiz and test codes. Every claim here is what
// is built, as the Curriculate repo's CLAUDE.md §C records it — the shape of
// the test (backend/services/study/bank.js TEST_COUNT, attempt.js MARKS and
// QUIZ_COUNT), the times (invitations.js TEST_MINUTES, QUIZ_MINUTES,
// TEST_CODE_MINUTES), practice dealing the least-met questions and the
// mistakes first (attempt.js practiceQueue), the pause on leaving the screen
// (routes/study.js pauseFor), the study mark (shared/studyMark.js) and the
// plans (routes/study.js PLAN_FOR). The test day in detail is /online-tests,
// the gold, pets and tournaments /gamified-studying. The students' own page is
// /study, which stays out of search.

export const metadata = pageMetadata({
  path: "/study-and-test",
  title: "Study & Test — practice tests, a quiz and the unit test from the set you already have",
  description:
    "Every Qrewzi set is also a study set, a quiz and a test. Practice tests that bring each student's mistakes back first — even offline in the car — a Study Guide, short lessons and review cards — then a quiz and a test on a different paper for every student, marked as they hand it in, with the grade yours to review.",
  socialTitle: "Practice tests that bring the mistakes back — then the test",
  socialDescription:
    "A study code for practice tests and quizzes that deal the questions a student missed first; a quiz and a test code for a different paper each, marked as they hand it in, paused if they leave the screen.",
  keywords: [
    "practice tests for students", "practice tests from a unit", "practice test that brings back mistakes", "study code for students",
    "online unit test for students", "online quiz for the classroom", "test that pauses when students leave the screen",
    "study guide for students", "spaced review cards", "worked examples for students", "study mark for the gradebook",
    "auto-marked short answers", "AI marking for teachers", "provisional grade teacher review", "Edsby import",
    "study with a partner", "study with parents at home", "gamified practice tests", "motivate students to study",
  ],
});

export default function StudyAndTestPage() {
  return (
    <GuidePage
      eyebrow="Study & Test"
      title="Study for it, then the quiz and the test — from the set you already have."
      answer={[
        "Every Qrewzi set is also a study set, a quiz and a test. Press 📚 Study, ✏️ Quiz or 📝 Test on the set's card and an invitation is copied for your class post. Qrewzi writes the questions from the set — matching, multiple choice, true or false, fill in the blanks, short answers and an essay — fact-checks every one, and keeps the test's own questions apart from the ones students practise on.",
        "With the study code, students take practice tests and practice quizzes as often as they like: the questions they've met least come first, and the ones they got wrong come back until they get them right. A Study Guide, short lessons, worked examples and review cards fill the gaps, and gold, pets and partner games keep them coming back. With the quiz or test code, every student gets a different paper, marked the moment they hand it in; the grade is provisional until it's reviewed — by you, or by itself after 24 hours.",
      ]}
      note="On phones, tablets and Chromebooks. Students sign in with their name and a PIN — no email, no accounts, nothing to install."
      closingTitle="Press 📚 Study on your next set."
      stepsTitle="From the set's card to the gradebook."
      steps={[
        { emoji: "📋", name: "Press a code on the card", body: "Study, Quiz or Test. The invitation is copied — the code, the link, how to sign in and the rules — ready to paste into your class post." },
        { emoji: "👁", name: "Preview the test", body: "See the test as a student sees it, with every answer. Strike any question, or move one between the test and practice. A question the fact checker doubted waits for you." },
        { emoji: "📚", name: "Students study", body: "A little at a time, all week: practice tests with feedback after every part, their mistakes first, 🔁 how far through the unit they are, and a class board of personal bests by board name." },
        { emoji: "📝", name: "Quiz or test day", body: "One attempt each, on their own devices or the class's tablets — a quiz in 20 minutes, a test in 50. Leaving the screen pauses it and is recorded, and you watch it all on the Live page." },
        { emoji: "📊", name: "Review and export", body: "The grade comes up as they hand in, provisional until it's reviewed — by you, or by itself after 24 hours. The report comes by email when the test closes, with the Edsby file — and the study report, with each student's study mark, follows it." },
      ]}
      pointsTitle="Why it's built this way."
      points={[
        { emoji: "🎯", title: "Mistakes come back first", body: "A question a student missed is back in their next practice, tagged 🎯 Try again — up to half of each part — until they get it right. The rest are the questions they've met least, so about four practice tests cover the whole unit." },
        { emoji: "📖", title: "Teaching, not just testing", body: "A Study Guide with your terms first, 📖 Learn it lessons on each concept, 📘 Show me how with a worked example — never the answer — and 🔁 review cards that bring a concept back 1, 3, 7, 14 and 30 days later." },
        { emoji: "🪙", title: "Reasons to practise again", body: "Good answers fill a jar of gold to spend on jokes, avatar pieces and pets they keep well by practising. Partner games with classmates or someone at home, and three-week tournaments you start." },
        { emoji: "📈", title: "Practice counts", body: "Each student's study mark is their best practice test — or best practice quiz at 75% — plus a bonus for practice quizzes finished at 80% or better. It's in the study report's Edsby file." },
        { emoji: "📴", title: "Practice in the car", body: "While connected, a student takes a study set offline: three practice tests, three practice quizzes and the Study Guide stay on their device for two weeks. The answers go to Qrewzi by themselves when they're back online, and the marks, gold and practice time arrive then. Quizzes and tests are only written online." },
        { emoji: "🔒", title: "Hard to cheat on", body: "A different paper for each student, no copy and paste, the answer key never on the device, a pause and a record every time they leave the screen, and the right answers kept shut until every class has written it." },
        { emoji: "🧑‍🏫", title: "The grade is yours", body: "Written answers are marked by AI against the unit, with feedback; one it couldn't mark is left out of the total, never counted wrong. Grades are provisional until you review them — or by themselves after 24 hours — and you can change any mark." },
        { emoji: "♿", title: "Built in for IEPs", body: "A student marked IEP gets fewer questions, a word bank to drag from, jot notes, half the essay target and answers built from points — and, finishing early with time to spare, ⭐ top-up questions that can only raise the mark." },
        { emoji: "📱", title: "Made for shared tablets", body: "Students sign in with their name and a four-digit PIN — no email, no account — and on a shared tablet the next student signs in fresh. A 🔑 Qrewzi name carries their avatar and gold from one class to the next." },
      ]}
      faqTitle="Study & Test, answered"
      faq={[
        { q: "What's on the test?", a: "Eight each of matching, true or false and fill in the blanks and ten multiple choice (a mark each), short answers (two marks each), an essay on their choice of two questions — one on the unit itself, one through the lens you set, such as the student's own worldview — and a group task as a bonus: its marks are added, never taken off. A maths test has show-your-work problems, and a word problem worked on paper in place of the essay. A quiz is the short version: five each of matching, multiple choice, true or false and fill in the blanks, in twenty minutes." },
        { q: "How do practice tests work?", a: "A practice test has the test's kinds of question, and more of each, from questions kept apart from the test's own. It deals the questions a student missed first, then the ones they've met least, with feedback after every part. They can practise as often as they like, and an unfinished one carries on for 14 days, on any device. A practice quiz is the quick version." },
        { q: "What is the jar of gold?", a: "Each student's jar for a unit, on the study screens. When a practice part is marked, coins pour out of the answers that earned them and into the jar: one for each right matching, multiple choice, true or false or fill-in answer, and more for short answers, working and the essay the better they are. Students spend the gold on jokes, riddles and brain teasers, hints, dark mode, avatar pieces and pets — and the jar still shows every coin they've earned. Quizzes and tests drop no gold." },
        { q: "Can students cheat by switching tabs?", a: "Leaving the screen pauses the test: the student writes what happened, and it carries on after a wait that grows each time — or at once when you unlock it. Every absence is on the Live page and the report, and a blink under two seconds is overlooked. Copying and pasting are off. Qrewzi can't see a second device on the desk, so the room still matters." },
        { q: "Who marks the written answers?", a: "Matching, multiple choice and true or false are marked exactly. Fill-in near misses, short answers, the essay and the group task are marked by AI against the unit, with feedback. Anything it couldn't mark is shown to you and left out of the total, and you can change any mark." },
        { q: "What do students see when they finish?", a: "Their grade, marked provisional, with a short summary of how they did. Once the quiz or test has closed for every class, they can open \"See what I got wrong\": the questions they lost marks on, with the right answers." },
        { q: "Can students practise without a connection?", a: "Yes, for practice tests, practice quizzes and the Study Guide. Press Take it offline while connected and a few practices are kept on the device for two weeks; the practice runs on the same screens, and the answers are sent, marked and counted when the device is next online. Learn it lessons, review cards, partner games and messages need a connection, and a quiz or test is only ever written online." },
        { q: "Can students study together?", a: "Yes. Up to two classmates on the same code play quick rounds together, each on their own screen, or someone from home joins with a code the student gives them. A practice partner fills any empty seat, and it counts as practice in your report." },
        { q: "Do students need accounts?", a: "No. A student types their name and makes a four-digit PIN the first time. With your class list uploaded they're matched to it, and can sign in with a short name code like maple42 instead. A 🔑 Qrewzi name, like otter117, signs them in on any of their classes' codes." },
        { q: "What about absent students, or a second class?", a: "A make-up code is made for the students who missed it — reopen it if someone missed the window — and a code for another class can run while the first class is still writing. Each student sits it once, whichever code they use." },
        { q: "Does it work with Edsby?", a: "Yes. Each code's results download as an Edsby import file, and the emailed report carries the same file. The study report's file carries each student's study mark." },
        { q: "Which plan is it on?", a: "Study codes come with Plus, and quiz and test codes with Pro. Every new account gets everything in Pro free for its first three months, no card needed." },
      ]}
      related={[
        { href: "/online-tests", label: "Online tests that mark themselves" },
        { href: "/gamified-studying", label: "Gamified studying" },
        { href: "/features#study-and-test", label: "Every feature" },
      ]}
    />
  );
}
