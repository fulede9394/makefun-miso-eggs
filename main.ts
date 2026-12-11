// Publishes the one-line recipe entry for the competition.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipeCard = {
  destination: process.env.MAKEFUN_OUTPUT_DIR
    ? `${process.env.MAKEFUN_OUTPUT_DIR}/entry.txt`
    : "/output/entry.txt",
  maxCharacters: 160,
  line: "Whisk 4 eggs with 1 tbsp white miso; brown 40g butter till nutty, scramble low and slow 3 minutes, rest 30s off heat — glossy, like a Tokyo hotel breakfast.",
};

function validate(candidate: string, limit: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must stay on one line");
  }
  if ([...trimmed].length > limit) {
    throw new Error(`entry exceeds ${limit} characters`);
  }
  return trimmed;
}

function publish(): void {
  const text = validate(recipeCard.line, recipeCard.maxCharacters);
  mkdirSync(dirname(recipeCard.destination), { recursive: true });
  writeFileSync(recipeCard.destination, `${text}\n`, "utf8");
}

publish();
