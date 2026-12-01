// The Useless Invention Pitch Tank — NapAlarm entry (program/v1).
//
// Writes one pitch line to /output/entry.txt: an alarm clock that
// wakes you five minutes before you fall asleep, so you never waste
// a good nap by actually sleeping. The joke is the self-defeating
// premise — a sleep aid that prevents sleep — capped by a button
// that does not work.

import { mkdirSync, writeFileSync } from "node:fs";

const SETUP =
  "The NapAlarm: an alarm clock that wakes you up five minutes before you fall asleep, so you never waste a good nap by actually sleeping.";
const PUNCH = "It has one button, and it does not work.";

// One line, two beats: the alarm that guards the nap from sleep,
// then the single feature that fails. Deadpan throughout.
const LINE = `${SETUP} ${PUNCH}`;

// The gate allows 1 to 200 characters on a single line; refuse to
// write an entry that would be invalid rather than shipping a line
// the scorer rejects. Newlines are rejected too: the entry must be
// exactly one line, and a stray line break would split the pitch.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(
    `entry is ${LINE.length} characters or not a single line, outside the 1-200 single-line gate`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
