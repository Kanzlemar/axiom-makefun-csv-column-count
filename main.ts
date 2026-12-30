import fs from 'node:fs';
import path from 'node:path';

function countColumns(line) {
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

function main() {
  const inputDir = '/input';
  const outputDir = '/output';
  const [inputName] = fs.readdirSync(inputDir);
  if (!inputName) throw new Error('No input file found');

  const data = fs.readFileSync(path.join(inputDir, inputName));
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 0x0d) throw new Error('CR found; only LF line endings are allowed');
  }
  if (data.length === 0 || data[data.length - 1] !== 0x0a) {
    throw new Error('Input must end with a trailing LF');
  }

  const lines = data.toString('utf8').split('\n');
  lines.pop();

  const outName = inputName.endsWith('.in') ? `${inputName.slice(0, -3)}.out` : `${inputName}.out`;
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, outName), `${lines.map(countColumns).join('\n')}\n`);
}

main();
