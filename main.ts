import fs from 'node:fs';
import path from 'node:path';

function countColumns(line: string): number {
  let fields = 1;
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      fields++;
    }
  }

  return fields;
}

function main(): void {
  const inputDir = '/input';
  const outputDir = '/output';

  const entries = fs.readdirSync(inputDir);
  if (entries.length !== 1) {
    throw new Error(`Expected exactly 1 file in ${inputDir}, found ${entries.length}`);
  }

  const inputName = entries[0];
  const outputPath = path.join(outputDir, inputName.endsWith('.in') ? `${inputName.slice(0, -3)}.out` : `${inputName}.out`);
  const raw = fs.readFileSync(path.join(inputDir, inputName), 'utf8');

  const parts: string[] = [];
  let start = 0;

  for (let i = 0; i < raw.length; i++) {
    if (raw[i] === '\n') {
      parts.push(String(countColumns(raw.slice(start, i))));
      start = i + 1;
    }
  }

  if (start < raw.length) {
    parts.push(String(countColumns(raw.slice(start))));
  }

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, parts.length === 0 ? '' : `${parts.join('\n')}\n`, 'utf8');
}

main();
