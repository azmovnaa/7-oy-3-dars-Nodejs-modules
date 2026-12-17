// 3-topshiriq
const fs = require('fs');
const path = require('path');

const students = JSON.parse(fs.readFileSync(path.join('data', 'students.json'), 'utf8'));

let total = 0;
let best = students[0];
students.forEach((student) => {
  total += student.score;
  if (student.score > best.score) {
    best = student;
  }
});

// toFixed matn qaytaradi, shuning uchun Number bilan songa aylantiramiz
const average = Number((total / students.length).toFixed(1));

const result = { average: average, best: best.name };
fs.writeFileSync(path.join('data', 'result.json'), JSON.stringify(result, null, 2));

console.log('result.json yozildi');
