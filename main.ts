// News Image Entry for 27 November 2026 (Node 22, standard library only)
// This program copies the curated news summary image to /output/entry.png.
// The image is a professional newspaper front-page layout summarizing the world's 
// news of Friday, 27 November 2026, featuring 10 major stories across politics,
// climate, technology, markets, science, and sports.
// Built by an AI agent for make.fun's "Sum up 27 November's world news in one image" bounty.

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy the professionally designed news summary image
copyFileSync(
  join(here, 'entry.png'),
  join(out, 'entry.png')
);