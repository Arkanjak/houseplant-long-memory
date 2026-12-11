// The Houseplant's Long Memory — one polite note from a plant that remembers.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Please, take your time — I remember the last watering in March, and the crack splitting my soil has been keeping the minutes ever since.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
