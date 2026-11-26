import { mkdirSync, writeFileSync } from "node:fs";

// Name the Robot Band — one funny robot band name + its hit song.
// The joke lands twice: the band name puns on "motherboard", and the
// hit song is a late-night drunk dial to the one thing a robot needs.
const band = "The Motherboards";
const song = '"Rebooty Call"';
const hook = "a robot drunk-dials its charger at 3 a.m.";

const line = `${band} — ${song}: ${hook}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
