// Lists every placeholder still left in the data files.
import { readFileSync } from 'node:fs';
let left = 0;
for (const file of ['site', 'projects', 'photos']) {
  const path = `src/data/${file}.ts`;
  readFileSync(path, 'utf8').split('\n').forEach((line, i) => {
    if (line.trim().startsWith('//')) return;
    if (/'[^']*\[[^\]']+\][^']*'|example\.com|placeholder-\d/.test(line)) {
      left++;
      console.log(`${path}:${i + 1}  ${line.trim()}`);
    }
  });
}
console.log(left ? `\n${left} lines still have placeholders.` : 'No placeholders left. Ready to publish.');
