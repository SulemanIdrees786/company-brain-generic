---
name: bulk-test-data-csv
description: Use when asked to generate large test data files - "make 1.5 million records csv", bulk upload / partial upload / upload test data, relation tables, or any CSV/Excel with thousands to billions of rows.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Bulk Test Data CSV

## Facts
- **Python is NOT installed** on this machine (Windows Store alias only). Use Node.js.
- Never build huge data in memory; stream with backpressure.

## Steps
1. Get the real column headers + valid foreign-key ids first: read the table schema / upload template, or ask for a sample row. Don't guess column names.
2. Write the generator script to the scratchpad, output file to the folder the user names (default: `Downloads`). Print the full absolute path when done.
3. Size check before running: rows × avg row bytes. 1.5M rows ≈ 100–200 MB fine. **1.5 billion rows ≈ 100+ GB** — warn about disk space and upload limits and confirm before generating.
4. Report: path, row count, file size, a 3-line sample.

## Generator (adapt columns)
```js
// node gen.js <out.csv> <rows>
const fs = require('fs');
const [out, rows = 1_500_000] = process.argv.slice(2);
const ws = fs.createWriteStream(out);
ws.write('EmitterID,ReceiverID,RelationType\n');
let i = 0;
(function write() {
  let ok = true;
  while (i < rows && ok) {
    i++;
    ok = ws.write(`${(i % 5000) + 1},${(i * 7 % 5000) + 1},${i % 3}\n`); // use real valid ids
  }
  if (i < rows) ws.once('drain', write); else ws.end(() => console.log('done', out, i));
})();
```
Duplicates matter: if the table has a unique constraint on the pair, generate unique combinations.
