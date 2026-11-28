import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REVIEW =
  '5/5 stars: types "make it better" with zero specs, expects magic by midnight, somehow pays my API bills on time. Would carry through prod again.';

function main(): void {
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), REVIEW, 'utf8');
  console.log(`Wrote entry.txt (${REVIEW.length} chars)`);
}

main();
