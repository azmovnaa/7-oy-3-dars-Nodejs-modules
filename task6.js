// 6-topshiriq
const fs = require('fs');
const path = require('path');

const todos = JSON.parse(fs.readFileSync(path.join('data', 'todos.json'), 'utf8'));

const lines = [];
let doneCount = 0;
todos.forEach((todo) => {
  if (todo.done) {
    lines.push(`[x] ${todo.title}`);
    doneCount++;
  } else {
    lines.push(`[ ] ${todo.title}`);
  }
});
lines.push(`Bajarildi: ${doneCount}/${todos.length}`);

fs.writeFileSync(path.join('data', 'todo-report.txt'), lines.join('\n') + '\n');

console.log('todo-report.txt yozildi');
