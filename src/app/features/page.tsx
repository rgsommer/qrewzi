import Link from "next/link";
import { pageMetadata } from "../seo";
import type { ReactNode } from "react";
import { GAME_MODES, BUILDER } from "../components/gameModes";
import GoldJarArt from "../components/GoldJarArt";

export const metadata = pageMetadata({
  path: "/features",
  title: "Features — five game modes, escape rooms, study codes, quizzes and tests",
  description:
    "Every Qrewzi feature: five game modes (and Choose your way, where students pick), Face-off's special rounds, trivia nights, escape-room mysteries, ImagineIt outdoor hunts, play that carries on when the Wi-Fi drops — and from every set a study code, a quiz and a test: practice that brings mistakes back first, study pets and tournaments, and tests that mark themselves.",
  socialTitle: "Every feature Qrewzi ships with",
  socialDescription:
    "Five game modes, trivia nights, escape rooms, outdoor photo hunts, a sub link that carries your setup — and from every set a study code, a quiz and a test: practice with a jar of gold and a pet to keep, tests marked as they hand in.",
  keywords: [
    "classroom game features", "classroom game modes", "whole class face-off game", "solo quiz game for the classroom", "classroom trivia night",
    "house points game", "school houses competition", "team building classroom game", "classroom escape room", "classroom mystery game", "murder mystery party game",
    "classroom quest game", "test review game", "musical chairs review game", "multi-room scavenger hunt", "outdoor scavenger hunt", "think pair share game", "projector leaderboard",
    "team superpowers", "mixed device classroom", "class list attendance", "game a substitute teacher can run",
    "social emotional learning activities", "classroom brain break", "debate game for students", "moderated chat debate for students",
    "outdoor photo scavenger hunt", "offline classroom game", "study buddy app", "trivia practice",
    "team grading", "each student's own grade", "Connect Four review game",
    "practice tests for students", "practice tests that bring back mistakes", "study guide for students", "spaced review cards",
    "gamified studying", "virtual pet for studying", "study tournament for students", "reward coins for good answers", "motivate students to study",
    "online unit test with anti-cheating", "self-marking online quiz", "online test accommodations for IEP", "Edsby import",
  ],
});

// The mode cards' copy; their names, emoji and one-liners come from gameModes.ts.
const MODE_BODY: Record<string, string> = {
  troopers: "The main game. Teams go station to station through the set in order, scanning each station's QR code to open its task.",
  raiders: "Teams raid a grid of mystery boxes, picking their next one. Every box hides a task; some challenge another team head-to-head.",
  duels: "Every player on their own device, paired 1-on-1, and with someone new the moment a duel ends. Each duel is one of five games — a quiz race, Connect Four, Tic-Tac-Toe, a buzz race or Brain Blitz head to head — rotated so every player meets each one.",
  faceoff: "No tasks: the whole game is face-offs on the projector. The room splits into Red and Blue for rounds of rapid questions; every device answers, faster right answers earn extra, and special rounds — Connect Four, Tug of war, a Wager round and more — come between the questions. Best of five, or rounds planned to end on your end time.",
  arena: "Everyone at their own device and seat, every player for themself, through the set in order. Tasks a seated player can't do are left out and listed, spoken debates become typed ones, and 🔥 Best Streak and 💡 Deep Thinker trophies change hands.",
};

// `id` makes a card a link target (/features#offline), for the home page's spotlight and elsewhere.
type Feature = { id?: string; name: string; body: string; href?: string; cta?: string; art?: ReactNode };
type Group = { id: string; eyebrow: string; title: string; items: Feature[] };

const GROUPS: Group[] = [
  {
    id: "modes",
    eyebrow: "Ways to play",
    title: "Five game modes, and Builder on top.",
    items: [
      ...GAME_MODES.map((m) => ({ name: `${m.emoji} ${m.name}`, body: MODE_BODY[m.id], href: `/game-modes#${m.id}`, cta: `How ${m.name} plays` })),
      { name: `${BUILDER.emoji} ${BUILDER.name}`, body: "An add-on to Qrewzers, Raiders and Solo Arena. Every task adds a layer to the castle, rocket or ark — gold, stone, brick, wood or straw, by how well it went — and every build is finished by the end of the set. Tap a weak layer to rebuild it; the mightiest build holds Master Builder.", href: "/game-modes#builder", cta: "How Builder works" },
    ],
  },
  {
    id: "games",
    eyebrow: "Kinds of game",
    title: "One engine, a lot of different nights.",
    items: [
      { name: "✅ Lesson review", body: "Describe the lesson in a line and Qrewzi builds a station game on what they've learned — tasks that go over the content (questions, matching, sorting, ordering, flashcard races), tuned to the topic and grade, with an interview only when the unit has people in it." },
      { name: "📚 Introduce a chapter", body: "A first meeting with new words, in five phases: guess what they mean, sort them, meet them in context, show them in a drawing, a mime or speech, then tie them together." },
      { name: "🔐 Escape rooms", body: "Any lesson, any theme, generated as a mystery that plays fair — suspects from the unit, evidence at every station, locks opened with the evidence, and a charge to prove — or a ready-made room. One case for the class or teams racing, a case board on every device, a tour the first time, hints from Qrewzi when a team falls behind the clock, and a case notebook to fill in by pencil.", href: "/escape-rooms", cta: "Classroom escape rooms" },
      { id: "murder-mystery", name: "🔎 Murder-mystery parties", body: "Two ready-made cases for adults — a night train in 1937 and a country house in 1924. Everyone on their own phone, the places printed or on the usual slips, the suspects crossed off by the players, and the murderer named with how and when. A big party races in teams; Qrewzi says how many rooms you need.", href: "/murder-mystery-party", cta: "Murder-mystery parties" },
      { name: "💭 Think-Pair-Share", body: "List your topics and Qrewzi writes a question a round. Each round teams pair up at a station: one shares an idea, the other writes down what it heard — then passes it on, from memory, to the next pair. Scored on how much of each idea arrives.", href: "/think-pair-share", cta: "How Think-Pair-Share plays" },
      { id: "imagineit", name: "🌳 ImagineIt outdoor hunts", body: "An outdoor photo scavenger hunt from a set or a topic: nature finds first — bark up close, a cloud with a shape — then imagination prompts written from the lesson. No QR codes: each team gets the prompts in its own order and passes the camera round. The projector shows a photo wall, then a slideshow and a class vote.", href: "/imagineit", cta: "How ImagineIt runs" },
      { id: "debate-match", name: "🎤 Debate Match", body: "Two teams argue a motion from the lesson in eight timed turns — introduction, opening, rebuttal and closing for each side — each spoken by a speaker the team names. Every turn is judged on the argument and the delivery, and on answering what the other side actually said. A team without a partner debates the AI." },
      { id: "chat-debates", name: "💬 Chat debates", body: "A typed debate for two or three, each with a side, moderated by Qrewzi: every message is checked before it's posted, Qrewzi throws in provocative, on-topic lines to answer, and the arguments are judged at the end. In Solo Arena a set's spoken debates are played this way, and you can read every one from the live page." },
      { id: "musical-chairs", name: "🪑 Musical Chairs", body: "The whole room plays, at the station cards: everyone to the middle, the music plays — and stops. A question on every screen, each answer a station colour: run and scan your answer's card. Wrong, or the last of the right ones, and that team is out. Last team standing wins." },
      { name: "🗺️ Quests", body: "A story mission the whole room plays at once. Teams earn coins with quick questions, buy the supplies the mission needs — each one dearer for everyone after every sale — and sell their spares to the teams that need them by showing a code. Every supply has its own picture, so the kit shows at a glance what's still missing." },
      { name: "🏆 Trivia nights", body: "Nine checked question banks — Bible, general knowledge, history, the Middle Ages, the 1950s, modern times, Christmas, Easter, Thanksgiving — dealt into rounds of buzzer clues, flashcard races, hangman and tic-tac-toe. Nothing to write; on Pro, your own topic too.", href: "/trivia-night", cta: "How a trivia night runs" },
      { name: "🙏 Prayer Rounds", body: "Paste your prayer points in any form. Small groups pray through them round by round, mixed afresh each round, with two Scripture promises on every card.", href: "/prayer", cta: "Prayer Rounds" },
      { name: "🎉 Fun nights & parties", body: "Youth group and camp nights and birthday parties: quick, active, guessable games on a light theme — never a test.", href: "/youth-groups#fun-nights", cta: "For youth groups" },
      { name: "💼 Team days at work", body: "Icebreakers, onboarding, quarterly kickoffs, offsites and staff parties. Pick your industry and the occasion, add your own words, and the players' screens speak to adults.", href: "/teams", cta: "Qrewzi for Teams" },
    ],
  },
  {
    id: "moments",
    eyebrow: "Mid-game moments",
    title: "Surprises that keep every team in it.",
    items: [
      { name: "⚔️ The face-off, once a game", body: "Switch it on and the whole room splits into two sides — Red on the left of the screen, Blue on the right — for a few rapid questions from the set. Every team on the side that takes a question scores, and faster right answers earn extra. It comes on its own: around halfway, or before teams head out to other rooms.", href: "/game-modes#faceoff", cta: "Or a whole game of them" },
      { id: "faceoff-rounds", name: "🎲 Special rounds in Face-off", body: "Between the quiz rounds: Connect Four and Tic-Tac-Toe (where the other side can answer in secret and steal), TapDance, a Tug of war, a Buzzer showdown, a Wager round, King of the Hill, Race to tap, Time Thieves and a bonus round where the room picks its sides. Tick the ones you like; they take turns from game to game, and no question is asked twice.", href: "/face-off", cta: "Round by round" },
      { id: "trophies", name: "🏆 Trophies that change hands", body: "🔥 Best Streak for the longest run of right answers and 💡 Deep Thinker for the best written answers, in Qrewzers, Raiders and Solo Arena — each held by one team, with 100 points, until another beats it." },
      { name: "👥 Groups, houses & showdowns", body: "The room splits into groups named for the lesson — 🔥 Flames vs 🕊️ Doves for Pentecost, ⚛️ Atoms vs 🧪 Beakers for chemistry — or your school's own houses, joined by code. Standings go by the average per team, so a bigger side isn't ahead for being bigger, and a house showdown puts one question on every device at once." },
      { name: "🦊 Catch Qrew", body: "Qrew the fox pops up on the players' screens for a few seconds, a handful of times a game; the first team to tap it scores. A team busy drawing, miming or moving isn't pulled away to chase it." },
      { name: "🌪️ Defend the village", body: "In Builder, a tornado, a dragon, a flood or a meteor shower heads for the builds. Every device gets the same quick question; if enough of the room gets it right, the shield holds and every team earns a bonus. Crocodiles creep up too — teams spend the coins their layers earn to push them back." },
      { name: "✨ Secret superpowers", body: "1 in 4 teams gets a hidden power on join: Wild Card, Torchlight, Jump Higher, Truth Seeker, Second Chance, X-Ray. Kids trade rumours about who has what." },
    ],
  },
  {
    id: "room",
    eyebrow: "Running the room",
    title: "Your room, your rules.",
    items: [
      { name: "🪜 Set up a step at a time", body: "The live page walks you through it — how they'll play, how it starts, when it ends, groups, where they play — and remembers your choices for next time. The end time starts three minutes before your class's bell, which it learns as you go." },
      { name: "⏱ Long for the time?", body: "With an end time set, the live page says how many tasks most teams will reach before it, and how many of those count toward the grade — so you can move the graded ones earlier, or pick a shorter set." },
      { name: "📺 GameMaster mode", body: "The projector dashboard you run: live leaderboard, station heat map, streak banners, celebrations and a session-complete finale." },
      { name: "🏫 Multi-room hunts", body: "Spread the game across the gym, the library and the hall: a set of station cards for each room, teams shared out across them, a room plan that moves them by the clock, and 🤫 \"Quiet and no running in the halls\" on every phone heading to another room. A scan in the wrong room says where to go." },
      { name: "🪧 Tape the cards up once", body: "The station cards on your walls aren't tied to any one game. Any teacher can run any set on them, any day — and two classes can play on the same cards at the same time, because each phone's scan counts only in its own game. Print a set for each room and leave it up." },
      { name: "🌳 Take it outside", body: "The station cards work outdoors too: zip-tie or tape them to stakes, fence posts or playground equipment and the schoolyard becomes the hunt. A matte laminate or a sheet protector keeps them dry and scannable — gloss catches the sun. Switch on Outdoor mode, and play from the shade where you can." },
      { name: "☀️ Outdoor mode", body: "One switch puts every device in the room on high-contrast screens for a hunt in the sun: a black page, a white card, black type a size larger, nothing faded or see-through. Each device saves the whole route and its pictures before the team goes out, and your screen shows when each team last synced. Tablets running Fully Kiosk turn their own brightness up to full, and back down after." },
      { id: "offline", name: "📶 Plays on when the Wi-Fi drops", body: "Every device keeps its team's next tasks. If the connection drops, the team plays on: stations still scan, answers wait on the device — \"📴 Offline — 2 answers waiting\" — and send in order when it's back. The few tasks that need the room live, like a team-vs-team match or a debate, wait until then, and say so." },
      { id: "class-list", name: "📋 Your class list", body: "Students tap their names from the list as they join — email optional. Or choose a group size and tap Auto-assign: the groups show large on the projector, with who fetches the tablet. See who isn't playing, mark them Absent, and the report and the Edsby file say so." },
      { id: "choose-your-way", name: "🎛️ Choose your way", body: "One room code, and each student picks how to play: round the QR codes, in a face-off on the projector, in duels or on their own at their seat. It's all the same set, and every way's scores come together in one report, one email and one Edsby file.", href: "/game-modes#choose", cta: "How it works" },
      { name: "✏️ Rename a team, and a team size of one", body: "Rename a team from its popup on the live page — its answers and report follow the new name. Set how many may share one device, and at one, nobody is asked for a team name: their own name is it." },
      { name: "👥 Phones of their own, in threes", body: "Students on phones of their own are grouped in threes for each task: one phone answers, the turn goes round so everyone gets an equal share, and the groups change every task. Or let teams form at the stations — and set how many may share one device." },
      { id: "sub", name: "🧑‍🏫 A sub link", body: "Share a set with a sub link and it carries your whole setup — mode, rooms, end time, a room plan, groups from your class list and your notes. The sub presses Start and the game opens on the projector; you can watch it live, and the report comes to you." },
      { name: "🎁 Release Bonuses", body: "The finishing and fastest-dash bonuses stay sealed when the game ends, until you release them with the whole class watching — then they pour in one team at a time, first place first, and the places can still change." },
      { name: "🖥️ On-screen only", body: "No scanning, no walking. Tasks that need students out of their seats are left out for that session, and everything else runs at the desk." },
      { name: "💻 Any device", body: "Phones, tablets and Chromebooks in one room. Hidden-QR laptop mode when webcams do the scanning." },
      { name: "🎵 Music and sound", body: "Each mode has its own theme music on the projector — quiet under play, louder, softer or off from the live page. Sound on the projector and every device, on the projector only, or off, and every screen has its own mute." },
      { name: "⚡ Quick Start presets", body: "Ready-made sets you can launch in one click — for a substitute, a filler day or a spare twenty minutes." },
      { name: "👀 Preview on a phone or tablet", body: "Step through any set exactly as a student's device shows it, task by task — no session, nothing to scan." },
      { name: "🕹️ Arcade & Galaxy skins", body: "Student screens in a neon Arcade sunset over a rolling grid, or a Galaxy of drifting stars and a ringed planet." },
    ],
  },
  {
    id: "tasks",
    eyebrow: "On the players' screens",
    title: "90+ task types, well past multiple choice.",
    items: [
      { name: "🧩 90+ task types", body: "Multiple choice, sort, sequence, timeline, mind map, matching, cloze, buzzer clues, flashcard races, TapDance, motion missions, speech recognition, script plays, role-play decks, hangman, Connect Four, FlipOut, live debates, drawing and miming, and more." },
      { id: "connect-four", name: "🔴 True/False Connect Four", body: "Two teams, one board. On your turn, pick the true (or the false) statement: right, and you drop a piece in the column you choose; wrong, and the turn passes. Four in a row wins, and a full board goes to the team with more right answers. A team with no one to play takes on the computer, which blocks and goes for the win." },
      { id: "flipout", name: "🃏 FlipOut", body: "Nine cards face down — on the projector for the whole room, or on each team's own device. Teams answer the set's multiple-choice and true/false questions against the clock; every three right answers earn a flip, and a wrong one knocks one off. Under a card: points, a clue, a layer on the build, Qrew let loose, a village threat, a steal, Robin Hood, a freeze, the hot potato, double or nothing, a trap. The mark is the right answers; what the cards give is bonus points." },
      { name: "🎯 Games with the lesson in them", body: "Hole in One: answer questions for coins, build the course, then pull back and putt. Treasure Runner stops for a question from the set every few orbs. Brain Blitz and the Speed Round let a player show the choices — worth half — when the word won't come, and Draw It has a coach that looks at the drawing and says what it sees. Mind Mapper fits a Chromebook's short screen." },
      { name: "📇 Flashcards they read", body: "Each card has to be on the screen long enough to read before it turns, and the deck ends with a quick check of a few of its cards — the check is the mark, not how fast they tapped through." },
      { name: "💃 TapDance", body: "The screen splits into a square for each player, everyone round the tablet. A card lands in someone's square — tap the mascot, tap a true statement, tap a false one and lose a point. For math and science the rounds ask for what's always, sometimes or never true." },
      { name: "🔍 Wonder and curiosity", body: "Mysterious Images sharpen from coloured blocks in five steps — guess early for a bonus. Curious Artifacts put a real museum object in their hands to zoom into: I see, I think, I wonder, then the reveal. Fake Texts let them eavesdrop on two people from history. People Meet and Enemies Meet put two historical figures side by side to answer the team's questions in character." },
      { name: "🌿 Wellbeing breaks", body: "A Nature Walk in a real forest, garden or lake: imagine being there, one slow breath, then tap a feeling, an intention for the day and what helps when a feeling gets big — no typing, and you see how the class is feeling. Puzzle Pieces rebuild a nature photo around a line from the lesson — a key term, a principle, or a verse — and the Cross-Body Breath is a guided calming stretch.", href: "/social-emotional-learning", cta: "SEL & brain breaks" },
      { name: "🤝 Social-emotional role play", body: "Teams act out an everyday school moment to practise one of seven skills — self-regulation, recognizing challenges, perseverance, relationships, self-awareness, self-confidence, critical and creative thinking — with pause points and a short talk at the end, always about the characters, never the students' own lives." },
      { name: "✍️ Write Me and Magic Question", body: "Write Me builds a topic sentence from word tiles, then the supporting sentences, then the paragraph in order — capitals and full stops appear only where a tile lands. Magic Question gives two opposing views: find the good in both, then everyone drags their name under the one they'd choose." },
      { name: "📄 Paper tasks", body: "Some thinking belongs on paper. A Printed task comes with a clean sheet to print — a drawing box, answer lines, a brainstorm web — you're reminded to print before the game, and teams hand in a photo of the finished page." },
      { name: "✏️ Write on the screen", body: "Typed answers can be handwritten instead, with a finger or a stylus, on a lined pad that turns the writing into text — or on paper, photographed. Handwriting earns a bonus." },
      { name: "✅ Answers marked in place", body: "The reveal lands on the player's own answers: boxes turn green or red, typed answers get a see-through correction, a sequence slides into order. And a timeline task looks like a timeline." },
      { name: "📱 Turn the phone sideways", body: "In landscape, tasks use the width — options two across, statements in columns, the timeline across the screen — and the extra strips fold away." },
      { name: "🛠️ Fix a set in one click", body: "Diagnose & Fix checks every task in a set and repairs the ones that wouldn't play, before they reach the room." },
    ],
  },
  {
    id: "practice",
    eyebrow: "Practice at home",
    title: "Practice at play.qrewzi.com, alone or with a buddy.",
    items: [
      { id: "study-practice", name: "📚 Study practice", body: "Students practise for a test on their own at play.qrewzi.com/practice: they pick the subject and play a set made from your latest unit's terms — every kind of task, on a phone, a tablet or a computer — with points for each task and for telling you what would make one better. Run it as a study challenge, where points follow right answers, with standings and the family joining in." },
      { name: "✍️ Written answers marked", body: "Teach It, open-text and short answers are marked in practice too, by meaning: an answer in other words, or another name for the same thing, counts. The result stays on screen until they move on." },
      { name: "📖 A words sheet on every task", body: "The unit's words and what they mean, A to Z, a tap away on any task — for the words not learned yet. It never points at the answer on the screen." },
      { id: "study-buddies", name: "👥 Study Buddies", body: "Two students pair up with a buddy code — made to be said out loud, never their sign-in code — and both have to accept. Each sees the other's buddy card: what they studied today and the words they're working on. Send a cheer, study the same task together live, duel for the first right answer, or play a buddy's tasks to beat their score." },
      { id: "trivia-rounds", name: "🎉 Trivia rounds", body: "Ten quick games from any of the nine trivia-night banks — quick-fire questions, buzzer clues, true or false, flashcard races, tic-tac-toe — dealt fresh every round, for a student playing on their own.", href: "/trivia-night", cta: "Trivia nights" },
      { name: "🔑 A nickname, not an email", body: "Students sign in to practice with a nickname and a player code, with no school email or real name. A phone, laptop or Chromebook of their own remembers them; a shared class tablet can be set to remember nobody." },
    ],
  },
  {
    id: "study-and-test",
    eyebrow: "Study codes",
    title: "Practice that brings the mistakes back.",
    items: [
      { id: "three-codes", name: "🔑 Three codes on every set", body: "Every set is also a study set, a quiz and a test. Press 📚 Study, ✏️ Quiz or 📝 Test on its card and an invitation is copied for your class post. The questions are written from the set and fact-checked — one the checker doubted waits for you — and 👁 Test preview shows the test as a student sees it.", href: "/study-and-test", cta: "How Study & Test works" },
      { name: "📚 Practice tests and quizzes", body: "As often as they like, with feedback after every part. A practice test has the test's kinds of question and more of each, dealing the questions a student has met least first — 🔁 \"Round 2 of 4\" says how far through the unit they are. A practice quiz is the quick version: five each of matching, multiple choice, true or false and fill in the blanks." },
      { name: "🎯 Mistakes first", body: "A question a student missed comes back in their next practice, tagged 🎯 Try again — up to half of each part, beside new ones — until they get it right. A short answer met again shows what they wrote last time." },
      { name: "📖 A Study Guide for every unit", body: "Your terms first, with their meanings, then sample test questions with the points to make and possible essay questions — on the student's study screen and on your set's card, ready to print. 🖨 A worksheet made from it comes with its answer key, kept so you can print the key again." },
      { name: "📖 Learn it, and 🔁 review cards", body: "Learn it teaches the unit's concepts one at a time — what it means, an example, two quick checks, and another way in if they miss — and review cards bring each one back 1, 3, 7, 14 and 30 days later. A question missed in practice puts its card back to tomorrow." },
      { name: "📘 Show me how", body: "Free, on any practice question: before they hand it in, the method and a worked example of another question of the same kind — never the answer; after, a walk-through of their own question." },
      { name: "🧩 Build it from points", body: "On a practice short answer, tap the points that answer it — some don't — instead of typing it out. On a test they may build two that way; a student marked IEP builds every one, and adds a concluding sentence of their own." },
      { name: "📈 A study mark for your gradebook", body: "Their best practice test — or their best practice quiz at 75% — plus 2 for each practice quiz finished at 80% or better, up to 10, capped at 100. It's on the study report and its Edsby file." },
      { name: "⏱ Practice time and top studiers", body: "Each student sees their practice time against their grade's average — time away from the screen left out — and the top three studiers get 🥇🥈🥉 — for the school year and for the current week — shown by board name, never a real name." },
      { id: "tournaments", name: "🏆 Three-week study tournaments", body: "Start one on Study live; students join in. Points for minutes practised, for engagement and for scores — capped each day, so a marathon doesn't win it — and more for studying across your subjects. A board for each grade, or one for everyone; the winners keep a trophy.", href: "/gamified-studying", cta: "Gamified studying" },
      { name: "📡 Study live", body: "Who is practising right now and on what, and who 👀 isn't studying the set. Challenge the students you pick to a quiz race, or one of them to Connect Four, and 👋 drop in with a hello they can wave back to." },
      { name: "📄 A set from a study sheet", body: "A student can photograph a study sheet from another class and make a study set from it to share with classmates. It belongs to that class's teacher, who is emailed the code and sees the results free, on any plan." },
    ],
  },
  {
    id: "rewards",
    eyebrow: "Gold, pets & partners",
    title: "Reasons to practise one more time.",
    items: [
      { id: "pot-of-gold", art: <GoldJarArt />, name: "🪙 A jar of gold for every unit", body: "Practice fills it: a coin for each right answer, and more for a written answer the better it is. Students spend the gold on jokes, riddles and brain teasers, hints, dark mode, avatar pieces and pets — and the jar still shows every coin they've earned, the spent ones faded. A practice test stops earning once they've been away from the screen for two minutes or more." },
      { id: "pets", name: "🐾 Study pets", body: "Hatch an egg with gold and see what comes out — 26 kinds in six tiers, from a hamster to a phoenix, collected in a Pet book. Up to four pets each, kept well by practising: scores feed their health, practice time their happiness. Water them, clean the cage, and they grow up and learn tricks. The class keeps a class pet together.", href: "/gamified-studying", cta: "Gamified studying" },
      { name: "🎨 An avatar, a board name, dark mode", body: "Students design an avatar — faces, skin tones, hair and head coverings free, extras bought with gold from any unit — shown on the class board only if they choose. A new board name from two lists of kind words, and 🌙 dark mode, are bought with gold too." },
      { id: "partner-games", name: "👥 Partner games", body: "Classmates on the same study code play quick rounds together, each on their own screen — or with someone at home, on a code the student gives them. A practice partner fills an empty seat, and studying with someone again after ten days earns bonus gold." },
      { name: "🎮 Games, and ⚔️ face-off runs", body: "As a unit's jar fills, Connect Four, Tic-Tac-Toe and a quiz race unlock — every turn a question from the unit, against a classmate or a practice partner. Face-off runs put them against a classmate's recorded time on the same question: beat it for gold." },
      { id: "messages", name: "💬 Messages to classmates", body: "Off until you turn it on. Students message classmates on the same study code by board name, at a gold a word; every message is checked before it's sent, and you can read them all. Under an hour's practice that week, it has to be about studying." },
      { id: "journal", name: "📓 MyJournal", body: "A private journal on the study screens that goes with the student from class to class and year to year. Nobody else reads it — except that an entry Qrewzi's safety check flags is sent to their teacher, so someone can help. They can print it or save it as a PDF." },
    ],
  },
  {
    id: "tests",
    eyebrow: "Quizzes & tests",
    title: "A different paper for everyone, marked as they hand it in.",
    items: [
      { name: "📝 The quiz and the test", body: "A quiz is 20 minutes on the unit's terms. A test is 50: matching, multiple choice, true or false, fill in the blanks, short answers, an essay — their choice of two — and a group task as a bonus. Every student gets a different paper and one attempt; the code is open for an hour from the first sign-in, or to the end time you set." },
      { name: "⚡ Marked as they hand it in", body: "The grade comes up the moment they hand in; written answers are marked by AI right behind it, against the unit. It stays provisional until you review it — or by itself after 24 hours — and you can change any mark." },
      { id: "anti-cheating", name: "🔒 Built against cheating", body: "No copy, cut or paste, and a typing robot is caught. Leaving the screen pauses the test: they write what happened, the wait grows each time, and you see every time. 👀 One tap warns a student to keep their eyes on their own screen. The answer key never reaches the device.", href: "/online-tests", cta: "Tests that mark themselves" },
      { name: "📡 The test's Live page", body: "Every student's progress as a bar that turns orange or red when their pace won't finish in time; whoever needs you — paused, away, a question waiting — at the top; and 📚 whether each studied the unit first, and how that's going." },
      { name: "🙋 Ask, 💡 a hint, 🧮 a calculator", body: "A student can ask what a question means: Qrewzi explains without giving the answer away, or passes the question to you. A 💡 hint card for one question. On a maths unit, 🧮 one calculation a test — or a calculator whenever they want, if you allow it on the set." },
      { name: "✍️ Maths, on paper too", body: "A maths test has show-your-work problems, marked on the answer and the work, and a word problem worked on paper: each student chooses one of two, and you mark it from the paper beside the model solution." },
      { name: "⏱ A countdown they can't miss", body: "In the last ten minutes the timer becomes a bar across the top of the screen — amber, then red — so nobody is caught out by the end." },
      { name: "📴 Take practice offline", body: "A student presses Take it offline on a study code while connected and keeps three practice tests, three practice quizzes and the Study Guide on their device for two weeks. They practise on the real screens in the car; the answers are sent by themselves when the device is back online, and the marks, gold and practice time arrive then. Quizzes and tests are only ever written online." },
      { name: "📶 Through a Wi-Fi drop", body: "Answers are kept on the device and sent in order when the Wi-Fi is back, timed by when they were handed in. A reload with no Wi-Fi opens the test where it was." },
      { name: "♿ Accommodations built in", body: "A student marked IEP gets fewer questions, a word bank to drag from, jot notes, half the essay target and answers built from points — and ⭐ top-up questions if they finish early with time to spare, which can only raise the mark." },
      { name: "📨 Make-ups, rewrites, another class", body: "Make-up and rewrite codes for the students who need them — reopened if someone missed the window — and ＋ a code for another class while the first is still writing. One sitting per student, across every code." },
      { name: "📊 The report", body: "When it closes, the report comes by email: how the class did with a graph of the spread, who wrote it without studying, and 📝 \"Make sure you understand these concepts\" — a note for students and families, ready to paste — with the Edsby file. The study report follows it." },
      { name: "❌ See what I got wrong", body: "Once the quiz or test has closed for every class, each student can look back at the questions they lost marks on, with the right answers — never while a classmate could still be writing it." },
      { id: "sign-in", name: "🔐 Names and PINs, no accounts", body: "Students sign in with their name and a four-digit PIN — or a short name code from your class list, or their 🔑 Qrewzi name, like otter117, which carries their avatar and gold between classes. No email needed. Already practising? They sign in at play.qrewzi.com/study with no code." },
    ],
  },
  {
    id: "after",
    eyebrow: "After the game",
    title: "The marking is done when the bell goes.",
    items: [
      { name: "📄 Your report", body: "Every game ends with a report for you: grades for each student, Bloom's taxonomy coverage, the curriculum standards the session touched, a note to parents and a class-chat blurb ready to paste." },
      { id: "own-grades", name: "👤 Each student's own grade", body: "On a shared tablet the tasks are dealt round the team evenly, and each answer records whose turn it was. Each student's grade blends their own turns with the team's — 70/30 unless you change it — and a filler answer like keyboard mash is flagged for you. Click a student in the report to see their turns. Students see feedback, never the grade." },
      { name: "📸 ImagineIt photos in the report", body: "An ImagineIt hunt's photos come with its report, email and PDF — and photos that arrive after the game, from a team that was out of range, are added to it." },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">The full box</div>
        <h1 style={{ marginTop: 12 }}>Everything Qrewzi ships with.</h1>
        <p style={{ marginTop: 18, fontSize: 18, color: "var(--slate)", maxWidth: "64ch" }}>
          A live, room-wide team game — for a lesson, a trivia night, an escape room or a youth night —
          with the projector keeping score and a report waiting for you at the end. And from every set,
          a study code, a quiz and a test.
        </p>
        <nav aria-label="Feature sections" style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="pill" style={{ fontSize: 12, padding: "7px 12px" }}>{g.eyebrow}</a>
          ))}
        </nav>

        {GROUPS.map((g) => (
          <div key={g.id} id={g.id} style={{ marginTop: 64, scrollMarginTop: 90 }}>
            <div className="eyebrow">{g.eyebrow}</div>
            <h2 style={{ marginTop: 10, marginBottom: 24 }}>{g.title}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
              {g.items.map((f) => (
                <div key={f.name} id={f.id} className="card" style={f.id ? { scrollMarginTop: 90 } : undefined}>
                  {f.art}
                  <h3 style={{ fontSize: 19 }}>{f.name}</h3>
                  <p style={{ marginTop: 10, color: "var(--slate)", fontSize: 15 }}>{f.body}</p>
                  {f.href && (
                    <p style={{ marginTop: 12, fontSize: 14, fontWeight: 900 }}>
                      <Link href={f.href}>{f.cta || "Read more"} →</Link>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div style={{ marginTop: 64, display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <a href="https://set.qrewzi.com/quickstart" className="btn btn-primary">Launch a ready-made game →</a>
          <Link href="/how-it-works" className="btn btn-secondary">See how it works</Link>
        </div>
      </div>
    </section>
  );
}
