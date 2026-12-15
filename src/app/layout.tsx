import type { Metadata, Viewport } from "next";
import { Unbounded, Nunito } from "next/font/google";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const display = Unbounded({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-display",
  display: "swap",
});
const body = Nunito({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Qrewzi — the classroom becomes the game | K-12 team games",
    template: "%s · Qrewzi",
  },
  description:
    "Qrewzi (say crew-zee) turns a lesson into a live team game: QR stations or an outdoor photo hunt, any device, a projector scoreboard, a report at the bell.",
  keywords: [
    "classroom escape room", "AI escape room generator", "Breakout EDU alternative",
    "classroom trivia night", "Bible trivia game", "house points game", "team building classroom game",
    "classroom games", "Kahoot alternative", "Blooket alternative", "live classroom activities",
    "classroom game modes", "1v1 classroom quiz game", "mystery box classroom game", "whole class face-off game",
    "youth group games", "church youth group activities", "small group prayer activity",
    "team-based learning", "station rotation", "QR code learning", "multi-room scavenger hunt",
    "interactive lessons", "K-12 game engine", "GameMaster dashboard",
    "educational games", "teacher game platform", "phone ban classroom activities",
    "Chromebook classroom games", "Ontario curriculum",
    "outdoor scavenger hunt", "outdoor photo scavenger hunt", "offline classroom game",
    "study buddy app", "trivia practice", "team grading",
    "practice tests for students", "online unit test", "gamified practice tests", "reward coins for good answers",
    "gamified studying", "study tournament for students", "online test with anti-cheating",
  ],
  metadataBase: new URL("https://www.qrewzi.com"),
  // No canonical here: it would be inherited by every page that does not
  // set its own. Each page names itself (seo.ts pageMetadata; the home page
  // in page.tsx).
  authors: [{ name: "Qrewzi" }],
  creator: "Qrewzi",
  publisher: "Qrewzi",
  category: "Education",
  applicationName: "Qrewzi",
  openGraph: {
    title: "Qrewzi — the classroom becomes the game",
    description:
      "Live, room-wide team games from a one-line lesson. Five game modes, 90+ task types, any device, projector scoreboard, report at the bell, and study, quiz and test codes from every set. Your first three months free.",
    url: "https://www.qrewzi.com",
    siteName: "Qrewzi",
    type: "website",
    locale: "en_CA",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Qrewzi — the classroom becomes the game",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Qrewzi — the classroom becomes the game",
    description:
      "Live, room-wide team games from a one-line lesson. Five game modes, 90+ task types, any device, projector scoreboard, report at the bell, and study, quiz and test codes from every set. Your first three months free.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.svg",
  },
};

// Next 14 takes the theme colour from the viewport export, not metadata.
export const viewport: Viewport = {
  themeColor: "#FF4D5B",
};

// Structured data: who we are and what the product is, including the app
// store listings. Rendered once in the root layout so every page carries it.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.qrewzi.com/#org",
      name: "Qrewzi",
      url: "https://www.qrewzi.com",
      logo: "https://www.qrewzi.com/apple-touch-icon.svg",
      email: "hello@qrewzi.com",
      address: { "@type": "PostalAddress", addressLocality: "Hamilton", addressRegion: "ON", addressCountry: "CA" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.qrewzi.com/#app",
      name: "Qrewzi",
      alternateName: "Qrewzi (crew-zee)",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web, Android, iOS",
      url: "https://www.qrewzi.com",
      description:
        "Turns a one-line lesson into a live, room-wide team game for classrooms, trivia nights and youth groups. Teams move between QR stations on any device, played as Qrewzers, Raiders, Duels, Face-off or Solo Arena, or head outside for an ImagineIt photo hunt; play carries on when the Wi-Fi drops; the projector keeps score; each student's grade (for the teacher) and a parent-ready report arrive at the bell.",
      publisher: { "@id": "https://www.qrewzi.com/#org" },
      offers: { "@type": "Offer", price: "0", priceCurrency: "CAD", description: "First three months free, no card needed" },
      installUrl: [
        "https://play.google.com/store/apps/details?id=net.curriculate.student",
        "https://apps.apple.com/app/id6788738826",
      ],
      audience: { "@type": "EducationalAudience", educationalRole: "teacher" },
      featureList: [
        "Five game modes: Qrewzers (station to station), Raiders (mystery boxes), Duels (1-on-1 — a quiz race, Connect Four, Tic-Tac-Toe, a buzz race or Brain Blitz), Face-off (the whole room in two sides) and Solo Arena (every player at their own seat), or Choose your way, where each student picks how to play on one room code",
        "Builder add-on: every task adds a layer to the team's build, with a Master Builder award",
        "A face-off once a game: the whole room in two sides for rapid questions, faster right answers earning extra",
        "Face-off special rounds: Connect Four, Tic-Tac-Toe, TapDance, Tug of war, a Buzzer showdown, a Wager round, King of the Hill, Race to tap and Time Thieves, taking turns from game to game",
        "Practice tests, practice quizzes and the Study Guide that go offline and send their answers when the device is back online",
        "Trophies that change hands: Best Streak and Deep Thinker",
        "Groups named for the lesson, or your school's houses, with a house showdown",
        "Trivia nights from nine checked question banks, or on your own topic",
        "Classroom escape rooms and quests generated from any lesson",
        "ImagineIt: an outdoor photo scavenger hunt from the lesson, with no QR codes, a photo wall and a class vote",
        "Play that carries on when the Wi-Fi drops; Outdoor mode saves the whole route on each device",
        "Debate Match: two teams, eight timed turns, judged on argument and delivery",
        "Two-team True/False Connect Four, or against the computer",
        "FlipOut: nine face-down cards on the projector, flipped by right answers",
        "Prayer Rounds: small-group prayer times for churches and youth groups",
        "Multi-room hunts, or on-screen only with no walking",
        "90+ task types beyond multiple choice",
        "GameMaster projector dashboard with a live leaderboard",
        "Phones, tablets and Chromebooks in one room",
        "A report after every session with grades for the teacher, Bloom's coverage and a note to parents",
        "Each student's own grade in team play, from the turns they held the device, with an Edsby CSV",
        "Study practice at home: Study Buddies, trivia rounds, a words sheet and written answers marked",
        "Study & Test: a study code, a quiz code and a test code for every set — practice tests that bring each student's mistakes back first, a Study Guide, Learn it lessons and review cards, and a jar of gold good answers fill",
        "Studying students come back to: study pets kept well by practising, avatars, partner games, face-off runs against classmates' times and three-week study tournaments",
        "Quizzes and tests that mark themselves: a different paper for every student, no copy and paste, a pause each time they leave the screen, provisional grades the teacher reviews, and an Edsby import file",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.qrewzi.com/#site",
      url: "https://www.qrewzi.com",
      name: "Qrewzi",
      publisher: { "@id": "https://www.qrewzi.com/#org" },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
