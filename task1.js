// 1-topshiriq
const path = require('path');

const files = ['photo.jpg', 'notes.txt', 'song.mp3', 'avatar.PNG', 'report.pdf'];
const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif'];

let imageCount = 0;
let otherCount = 0;

files.forEach((file) => {
  const extension = path.extname(file).toLowerCase();
  let newPath;
  if (imageExtensions.includes(extension)) {
    newPath = path.join('uploads', 'images', file);
    imageCount++;
  } else {
    newPath = path.join('uploads', 'other', file);
    otherCount++;
  }
  console.log(`${file} -> ${newPath}`);
});

console.log(`Rasmlar: ${imageCount} ta, boshqa fayllar: ${otherCount} ta`);
