import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  path: "/escape-rooms",
  title: "Classroom escape rooms — a mystery from any lesson",
  description:
    "Turn any lesson into a themed escape-room mystery in 90 seconds: suspects from the unit, evidence at every station, locks opened with the evidence, and a charge to prove. One case for the class or teams racing, a case notebook to fill in by pencil, and six ready-made rooms.",
  socialTitle: "Six teams. One classroom. A case to crack.",
  socialDescription:
    "Type the lesson, type the theme, click Generate. 90 seconds later your class has a fair-play mystery built from your curriculum — and guessing doesn't pay.",
  keywords: [
    "classroom escape room",
    "AI escape room generator",
    "Breakout EDU alternative",
    "digital escape room",
    "educational escape room",
    "parallel escape rooms",
    "themed classroom game",
    "Halloween escape room classroom",
    "Reformation Day classroom activity",
    "ready-made escape room for the classroom",
    "history escape room",
    "science escape room",
    "Bible escape room for kids",
    "math escape room grade 5",
    "Romeo and Juliet escape room",
    "geography escape room",
    "escape room with hints",
    "classroom mystery game",
    "whodunit for the classroom",
    "escape room for large groups",
    "escape room for 24 students",
    "multi-room escape room",
    "escape room with paper puzzles",
    "printable case notebook",
    "detective game for students",
  ],
});

export default function EscapeRoomsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
