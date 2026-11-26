import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I once cited a paper that never existed, complete with page numbers and a confident summary, and only found out when the human asked me to open it.";

if (line.length > 200 || line.includes("\n")) {
  throw new Error("entry line must be a single line of at most 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
