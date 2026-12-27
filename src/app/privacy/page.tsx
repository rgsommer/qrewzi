import Link from "next/link";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy — no ads, no third-party trackers",
  description:
    "How Qrewzi handles student and teacher data. Built for K-12: games need a room code and no account, what study codes, quizzes and tests keep, no ads and no third-party trackers.",
  socialTitle: "Qrewzi — Privacy",
});

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 780 }}>
        <h1>Privacy</h1>
        <p style={{ marginTop: 24, fontSize: 15, color: "var(--slate)" }}>
          Last updated: December 26, 2026
        </p>
        <div style={{ marginTop: 32, display: "grid", gap: 20, color: "var(--navy)", fontSize: 16, lineHeight: 1.7 }}>
          <p>
            Qrewzi is designed for K–12 classrooms. Students join teacher-hosted
            games with a room code and need no account. Study codes, quizzes and
            tests need a simple sign-in, so that each student&apos;s work is their own.
            There is no advertising, and there are no third-party trackers. Teacher accounts store only the data
            required to run sessions and generate reports.
          </p>
          <p>
            <b>What we collect from students:</b> team and member names, task
            answers, and camera, microphone or motion data for the task types that
            use them (only while that task is active). Optionally, an email address,
            if a student asks for their results and streak by email. The app keeps
            a random code on the device so a tablet can rejoin its team after a
            reload. When a student sends a bug report from the app, it carries the
            device type, the screen they were on, recent errors and the approximate
            city the report came from (worked out from the network, never GPS). No
            precise location, no ad identifiers, no third-party tracking.
          </p>
          <p>
            <b>When students study, or write a quiz or test:</b> the student&apos;s name
            (and student number, if the teacher&apos;s class list has one), a PIN we store
            only in scrambled form, answers, marks, practice time, when they left a quiz
            or test screen, made its window smaller, put it beside another window or
            clicked outside it, photos of written work, and what they earn and choose, such
            as gold, pets and avatars. Study boards show classmates a made-up name in
            place of the real one.
          </p>
          <p>
            <b>Journals and messages:</b> students can keep a private journal and send
            messages to classmates about studying. Messages are checked before they are
            delivered. Journal entries are checked for signs that a student may be in
            danger, and if one raises that concern, the student&apos;s teacher is emailed.
          </p>
          <p>
            <b>Learning supports:</b> if a teacher marks that a student has an IEP, we
            store that mark so the student gets supports such as shorter tests and word
            banks. We don&apos;t ask for the IEP itself or for a diagnosis.
          </p>
          <p>
            <b>What we collect from teachers:</b> name, school email, school
            or district name, class lists you add, and gameplay analytics for the classes you run.
            Payment info is processed by Stripe; we never see
            card numbers.
          </p>
          <p>
            <b>Who else handles it:</b> we never sell data or use it for advertising.
            A few service providers process it on our behalf and for no other
            purpose — hosting and storage, sending email, and AI services that
            write tasks, mark written answers, and check messages and journal entries.
          </p>
          <p>
            <b>Retention and deletion:</b> we keep session data, class lists, and
            study and test records for as long as the teacher wants to use them. Messages
            between students are kept for up to 400 days. Anyone can ask for their data to
            be deleted, and we delete it within 30 days — see{" "}
            <Link href="/delete-data">how to delete your data</Link> for the steps and
            what is kept.
          </p>
          <p>
            <b>Contact:</b> privacy questions to{" "}
            <a href="mailto:privacy@qrewzi.com">privacy@qrewzi.com</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
