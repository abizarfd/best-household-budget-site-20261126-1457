// The Marlowe Ledger — hand-in program (Node 22, standard library only).
//
// It copies the site (app/) and its screenshots (screenshots/) into the
// output directory and writes the dossier there with the kit's dossier
// library. It runs twice in the grader and both runs must write the same
// bytes, so it does nothing time- or order-dependent: the copy is a plain
// recursive copy and the dossier is built from the files alone.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

// The caps this competition's gate uses (RULES.txt: dossier_matches and
// the gate rows). Screenshots: 3 to 4 images, each at most 256 KiB.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(REPO_ROOT, name);
  const to = join(OUTPUT_DIR, name);
  cpSync(from, to, { recursive: true });
}

function handIn(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  // Clear the previous run's files without removing OUTPUT_DIR itself:
  // in the grader /output is a mounted volume, and removing the mount
  // point fails with EBUSY (exit 1). The grader runs this program twice,
  // so the second run must start from the same empty directory.
  for (const entry of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
  }
  copyTree("app");
  copyTree("screenshots");
  const dossier = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
  writeFileSync(join(OUTPUT_DIR, "dossier.json"), dossier);
}

handIn();
