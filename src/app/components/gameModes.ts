// The game's modes as the app names them (shared/gameModes.js in the
// Curriculate repo): the names, emoji and one-liners match what the live
// page, the projector badge and the players' screens show, so a class that
// reads them here meets the same words in the game. The ids are the app's
// own ("troopers" is Qrewzers' id, kept from its old name).

export type GameMode = {
  id: "troopers" | "raiders" | "duels" | "faceoff" | "arena";
  name: string;
  emoji: string;
  blurb: string;
};

export const GAME_MODES: GameMode[] = [
  { id: "troopers", name: "Qrewzers", emoji: "🪖", blurb: "Teams go station to station, through the set in order." },
  { id: "raiders", name: "Raiders", emoji: "🏴‍☠️", blurb: "Teams raid the mystery boxes, picking their next one." },
  { id: "duels", name: "Duels", emoji: "🥊", blurb: "Every player on their own — paired 1-on-1, then with someone new after every duel; first right answer wins. A different game each duel: a quiz race, Connect Four, Tic-Tac-Toe, a buzz race or Brain Blitz." },
  { id: "faceoff", name: "Face-off", emoji: "⚔️", blurb: "The whole room in two sides, rapid-fire rounds on the screen — with special rounds like Connect Four, Tug of war and a Wager round between them. Faster right answers earn extra." },
  { id: "arena", name: "Solo Arena", emoji: "🏟️", blurb: "Everyone on their own device at their seat, every player for themself, through the set in order." },
];

// Builder goes with Qrewzers, Raiders and Solo Arena (shared/gameModes.js
// MODE_OPTIONS: builder is on for linear, mystery and arena).
export const BUILDER = {
  name: "Builder",
  emoji: "🏗️",
  blurb: "An add-on to Qrewzers, Raiders and Solo Arena: each team builds a castle, a rocket, Noah's Ark… a layer for every task, in gold, stone, brick, wood or straw by how well it went.",
};
