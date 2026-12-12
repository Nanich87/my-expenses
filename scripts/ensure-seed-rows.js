// Създава app/data/seed-rows.ts от примерния файл, ако липсва (напр. след git clone).
// Creates app/data/seed-rows.ts from the example file if it is missing (e.g. after git clone).
const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'app', 'data');
const target = path.join(dataDir, 'seed-rows.ts');
const example = path.join(dataDir, 'seed-rows.example.ts');

if (!fs.existsSync(target)) {
  fs.copyFileSync(example, target);
  console.log('Created app/data/seed-rows.ts from seed-rows.example.ts');
}
