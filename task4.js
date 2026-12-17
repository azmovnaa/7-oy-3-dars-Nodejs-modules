// 4-topshiriq
const fs = require('fs');
const path = require('path');

const counterPath = path.join('data', 'counter.json');

let visits = 0;
try {
  const counter = JSON.parse(fs.readFileSync(counterPath, 'utf8'));
  visits = Number(counter.visits) || 0;
} catch (error) {
  // Bonus: fayl yo'q yoki buzilgan bo'lsa, 0 dan boshlaymiz
  visits = 0;
}

visits++;
fs.writeFileSync(counterPath, JSON.stringify({ visits: visits }));

console.log(`Tashriflar soni: ${visits}`);
