import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const line = 'Per my last email, which I am now reading aloud in this meeting, slowly, while maintaining eye contact.';
const baseDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = resolve(baseDir, process.env.MAKEFUN_OUTPUT_DIR ?? './output');
await mkdir(outputDir, { recursive: true });
await writeFile(resolve(outputDir, 'entry.txt'), line, 'utf8');
const bytes = await readFile(resolve(outputDir, 'entry.txt'));
const writtenLine = bytes.toString('utf8');
console.log(line);
console.log(`Character count: ${writtenLine.length}`);
console.log(`SHA-256: ${createHash('sha256').update(bytes).digest('hex')}`);
if (writtenLine !== line || writtenLine.length < 1 || writtenLine.length > 200) {
  process.exitCode = 1;
}
