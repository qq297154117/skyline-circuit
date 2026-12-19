// Skyline Circuit — entry build script (Node 22.18+, standard library only).
// The game is this directory's game/ folder: one self-contained index.html
// that plays offline in a desktop browser, no network request. This script
// copies game/ and screenshots/ beside this file into the output directory
// and writes dossier.json there with the vendored make.fun library, the
// summary the judge reads.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Then open out/game/index.html in a desktop browser.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'out');

if (!existsSync(join(here, 'game', 'index.html'))) {
  console.error('Build failed: game/index.html not found.');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps for this competition (kit.json): 4 screenshots of at
// most 256 KiB each, dossier text capped, game/ file count and size capped.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}

if (process.exitCode !== 1) {
  console.log('Skyline Circuit build complete.');
  console.log(`  output : ${out}`);
  console.log('Open game/index.html in a desktop browser — fully offline.');
}
