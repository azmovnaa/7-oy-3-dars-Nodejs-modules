// 2-topshiriq
const fs = require('fs');
const path = require('path');

const students = JSON.parse(fs.readFileSync(path.join('data', 'students.json'), 'utf8'));

console.log(`O'quvchilar soni: ${students.length}`);
students.forEach((student, index) => {
  console.log(`${index + 1}. ${student.name}: ${student.score}`);
});
