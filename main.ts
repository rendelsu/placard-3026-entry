import fs from 'node:fs';
import path from 'node:path';

const entryText = 'Smart speaker, circa 2026: a fabric-covered cylinder that set pasta timers, misheard song requests, and was unplugged whenever its owners discussed whether it was listening.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

fs.mkdirSync(outputDir, { recursive: true, mode: 0o755 });
fs.chmodSync(outputDir, 0o755);
fs.writeFileSync(path.join(outputDir, 'entry.txt'), entryText, 'utf8');
