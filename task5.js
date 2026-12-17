// 5-topshiriq
const fs = require('fs');
const path = require('path');

let text;
try {
  text = fs.readFileSync(path.join('data', 'config.json'), 'utf8');
} catch (error) {
  console.log('config.json topilmadi');
  process.exit(0);
}

let config;
try {
  config = JSON.parse(text);
} catch (error) {
  console.log('config.json buzilgan');
  process.exit(0);
}

console.log(`Sayt nomi: ${config.siteName}, mavzu: ${config.theme}`);
