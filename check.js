// O'z-o'zini tekshirish skripti. Bu faylni O'ZGARTIRMANG!
// Ishga tushirish: node check.js
// Tekshiruv loyihaning vaqtinchalik nusxasida ishlaydi, sizning fayllaringizga tegmaydi.
const { spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.dirname(require.resolve('./task1.js'));
const TOTAL = 18;
const DATA = {
  'students.json': JSON.stringify([
    { name: 'Ali', score: 85 }, { name: 'Malika', score: 97 }, { name: 'Bekzod', score: 72 },
    { name: 'Dilnoza', score: 90 }, { name: 'Sardor', score: 63 },
  ]),
  'counter.json': JSON.stringify({ visits: 0 }),
  'config.json': JSON.stringify({ siteName: 'Najot Blog', theme: 'dark' }),
  'todos.json': JSON.stringify([
    { title: 'Uy vazifa', done: true }, { title: 'Sport', done: false },
    { title: "Kitob o'qish", done: true }, { title: "Xona yig'ish", done: false },
  ]),
};
const temps = [];
let passed = 0;
let total = 0;

function ok(cond, label) {
  total++;
  if (cond) passed++;
  console.log(`${cond ? '✅' : '❌'} ${label}`);
}

function freshCopy() {
  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'fn4-check-')));
  temps.push(base);
  const dir = path.join(base, 'project');
  const skip = path.join(ROOT, 'node_modules');
  fs.cpSync(ROOT, dir, { recursive: true, filter: (src) => src !== skip && !src.startsWith(skip + path.sep) });
  const dataDir = path.join(dir, 'data');
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.mkdirSync(dataDir);
  for (const [name, text] of Object.entries(DATA)) fs.writeFileSync(path.join(dataDir, name), text);
  return dir;
}

function run(dir, file) {
  const r = spawnSync(process.execPath, [file], { cwd: dir, encoding: 'utf8', timeout: 5000 });
  return (r.stdout || '') + (r.stderr || '');
}

const noStack = (out) => !/\n\s+at .+:\d+:\d+/.test(out);
const lines = (out) => out.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
const readJson = (file) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return null; } };
const readText = (file) => { try { return fs.readFileSync(file, 'utf8'); } catch { return ''; } };

function main() {
  console.log('\n1-topshiriq: task1.js');
  const a = freshCopy();
  const t1 = lines(run(a, 'task1.js'));
  const has = (name, folder) => t1.some((l) => l.includes(name) && l.includes(path.join('uploads', folder, name)));
  ok(has('photo.jpg', 'images') && has('avatar.PNG', 'images'), "rasmlar uploads/images ga (katta harfli .PNG ham)");
  ok(has('notes.txt', 'other') && has('song.mp3', 'other') && has('report.pdf', 'other'), 'qolganlari uploads/other ga');
  ok(t1.some((l) => /Rasmlar:\s*2 ta/.test(l) && /boshqa fayllar:\s*3 ta/.test(l)), "Rasmlar: 2 ta, boshqa fayllar: 3 ta");

  console.log('\n2-topshiriq: task2.js');
  const t2 = lines(run(a, 'task2.js'));
  ok(t2.some((l) => /O'quvchilar soni:\s*5\b/.test(l)), "O'quvchilar soni: 5");
  ok(t2.includes('1. Ali: 85') && t2.includes('2. Malika: 97') && t2.includes('5. Sardor: 63'), "har bir o'quvchi raqami bilan: '1. Ali: 85'");
  ok(t2.filter((l) => /^\d+\. .+: \d+$/.test(l)).length === 5, "jami 5 ta qator, ortiqcha yoki kam emas");

  console.log('\n3-topshiriq: task3.js');
  const t3 = run(a, 'task3.js');
  const result = readJson(path.join(a, 'data', 'result.json'));
  ok(!!result && result.best === 'Malika', "result.json: best = Malika");
  ok(!!result && result.average === 81.4, 'result.json: average = 81.4 (son, matn emas)');
  ok(t3.includes('result.json yozildi') && noStack(t3), "konsolda: result.json yozildi");

  console.log('\n4-topshiriq: task4.js');
  const c1 = run(a, 'task4.js');
  const after1 = readJson(path.join(a, 'data', 'counter.json'));
  ok(/Tashriflar soni:\s*1\b/.test(c1) && after1 && after1.visits === 1, "1-marta: Tashriflar soni: 1, counter.json da visits = 1");
  const c2 = run(a, 'task4.js');
  const c3 = run(a, 'task4.js');
  const after3 = readJson(path.join(a, 'data', 'counter.json'));
  ok(/Tashriflar soni:\s*2\b/.test(c2) && /Tashriflar soni:\s*3\b/.test(c3), '2- va 3-marta: 2, keyin 3');
  ok(!!after3 && after3.visits === 3, 'counter.json da visits = 3 saqlandi');

  console.log('\n5-topshiriq: task5.js');
  const s1 = run(a, 'task5.js');
  ok(/Sayt nomi:\s*Najot Blog,\s*mavzu:\s*dark/.test(s1), 'Sayt nomi: Najot Blog, mavzu: dark');
  const cfg = path.join(a, 'data', 'config.json');
  fs.rmSync(cfg);
  const s2 = run(a, 'task5.js');
  ok(s2.includes('config.json topilmadi') && !s2.includes('config.json buzilgan') && noStack(s2), "config.json yo'q → faqat 'config.json topilmadi', dastur yiqilmadi");
  fs.writeFileSync(cfg, '{ "siteName": "Najot Blog", ');
  const s3 = run(a, 'task5.js');
  ok(s3.includes('config.json buzilgan') && noStack(s3), 'buzilgan JSON → config.json buzilgan, dastur yiqilmadi');

  console.log('\n6-topshiriq: task6.js');
  const t6 = run(a, 'task6.js');
  const report = lines(readText(path.join(a, 'data', 'todo-report.txt')));
  ok(report[0] === '[x] Uy vazifa' && report[1] === '[ ] Sport' && report[2] === "[x] Kitob o'qish" && report[3] === "[ ] Xona yig'ish", "todo-report.txt: '[x] Uy vazifa', '[ ] Sport' ...");
  ok(report[4] === 'Bajarildi: 2/4' && report.length === 5, "oxirgi qator: Bajarildi: 2/4");
  ok(t6.includes('todo-report.txt yozildi') && noStack(t6), 'konsolda: todo-report.txt yozildi');

  console.log("\nBonus (majburiy emas): task4.js da counter.json yo'q yoki buzilgan bo'lsa");
  const b = freshCopy();
  const counter = path.join(b, 'data', 'counter.json');
  fs.rmSync(counter);
  const m1 = run(b, 'task4.js');
  const okMissing = /Tashriflar soni:\s*1\b/.test(m1) && (readJson(counter) || {}).visits === 1;
  fs.writeFileSync(counter, '{ "visits": ');
  const m2 = run(b, 'task4.js');
  const okBroken = /Tashriflar soni:\s*1\b/.test(m2) && (readJson(counter) || {}).visits === 1;
  console.log(okMissing && okBroken ? '⭐✅ bonus: hisoblagich 1 dan qayta boshlandi' : '⭐➖ bonus bajarilmagan');

  console.log(`\n🏁 Natija: ${passed}/${total}`);
}

try {
  main();
} catch (err) {
  console.log(`❌ Tekshiruvda kutilmagan xato: ${err.message}`);
  console.log(`\n🏁 Natija: ${passed}/${TOTAL}`);
} finally {
  for (const t of temps) fs.rmSync(t, { recursive: true, force: true });
}
