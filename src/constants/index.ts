import { Options, Orientation } from "../types";

// Easy
// 8 words, top to bottom, left to right
export const easyConfig: Options = {
  numWords: 8,
  orientations: [Orientation.LeftToRight, Orientation.TopToBottom],
  reversed: false,
  buffer: 4,
  canSharedLetters: false,
};

// Med
// 12 words, top to bottom, left to right, diagonal

// Hard
// 15 words, top to bottom, left to right, diagonal, reversed

export const colors = [
  "bg-amber-400",
  "bg-blue-400",
  "bg-cyan-400",
  "bg-emerald-400",
  "bg-green-400",
  "bg-indigo-400",
  "bg-lime-400",
  "bg-orange-400",
  "bg-purple-300",
  "bg-red-400",
  "bg-sky-400",
  "bg-teal-400",
  "bg-violet-400",
  "bg-yellow-400",
  "bg-fuchsia-400",
  "bg-pink-400",
  "bg-rose-400",
];
