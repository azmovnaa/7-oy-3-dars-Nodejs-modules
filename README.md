# path va fs: 6 ta kichik topshiriq

Bolalar, bugun fayllar bilan ishlaymiz. Har bir topshiriq alohida faylda, bir-biriga bog'liq emas. Qaysi biridan boshlasangiz ham bo'ladi.

```
FN4_Nodejs_path_fs/
├── data/
│   ├── students.json
│   ├── counter.json
│   ├── config.json
│   └── todos.json
├── task1.js ... task6.js   shularni to'ldirasiz
└── check.js                tekshiruvchi, o'zgartirmang
```

Node'dan ishlatadiganimiz: `require('fs')` va `require('path')` bilan ulanadigan `path.join`, `path.extname`, `fs.readFileSync`, `fs.writeFileSync`. Qolgani o'zingiz biladigan JavaScript: `console.log`, `for`, `forEach`, `if`, `includes`, `toLowerCase`, `toFixed`, `Number`, `JSON.parse`, `JSON.stringify`, `try/catch`. Boshqa narsa kerak emas. Har bir faylni papka ichida turib ishga tushiring: `node task1.js`. Shuning uchun yo'llar `path.join('data', 'students.json')` ko'rinishida bo'ladi.

## Topshiriqlar

1-topshiriq, `task1.js`. Foydalanuvchi 5 ta fayl yukladi, ro'yxati `task1.js` ichida tayyor turibdi. Rasmlar `uploads/images` ga, qolganlari `uploads/other` ga tushishi kerak. Har bir fayl uchun yangi yo'lni chiqaring, oxirida nechta rasm va nechta boshqa fayl borligini yozing. Rasm kengaytmalari: `.jpg`, `.jpeg`, `.png`, `.gif`. Katta harf bilan yozilgani ham (`.PNG`) rasm hisoblanadi.

```
photo.jpg -> uploads\images\photo.jpg
notes.txt -> uploads\other\notes.txt
song.mp3 -> uploads\other\song.mp3
avatar.PNG -> uploads\images\avatar.PNG
report.pdf -> uploads\other\report.pdf
Rasmlar: 2 ta, boshqa fayllar: 3 ta
```

Yo'ldagi chiziqni `path.join` kompyuteringizga qarab o'zi qo'yadi: Windows'da `\`, macOS va Linux'da `/`. `check.js` ikkalasini ham to'g'ri qabul qiladi, siz chiziqni qo'lda yozmang.

2-topshiriq, `task2.js`. `data/students.json` ni o'qing va o'quvchilar ro'yxatini chiqaring:

```
O'quvchilar soni: 5
1. Ali: 85
2. Malika: 97
3. Bekzod: 72
4. Dilnoza: 90
5. Sardor: 63
```

3-topshiriq, `task3.js`. Shu o'quvchilarning o'rtacha balini (bitta kasr xonasigacha) va eng yuqori ball olganini toping. Natijani `data/result.json` ga yozing, konsolga esa `result.json yozildi` chiqsin.

```json
{ "average": 81.4, "best": "Malika" }
```

`average` matn emas, son bo'lsin: `"81.4"` emas, `81.4`. Eslatma: `toFixed` matn qaytaradi. JSON fayl ichidagi bo'shliqlar va qatorlar muhim emas, `check.js` faqat qiymatlarni tekshiradi.

4-topshiriq, `task4.js`. Sayt tashriflari hisoblagichi. `data/counter.json` da `{ "visits": 0 }` turibdi. Dastur har safar ishga tushganda sonni 1 ga oshirib, faylga qayta yozsin va konsolga chiqarsin:

```
Tashriflar soni: 1
```

Ikkinchi marta ishga tushirsangiz `Tashriflar soni: 2`, keyin 3 va hokazo. Dasturni yopib qayta ochsangiz ham son yo'qolmaydi, chunki u faylda saqlanadi.

5-topshiriq, `task5.js`. Sayt sozlamalari `data/config.json` da. Uni o'qib, shunday chiqaring:

```
Sayt nomi: Najot Blog, mavzu: dark
```

Fayl bilan muammo bo'lsa, dastur qizil xato chiqarib yiqilmasin:

| Holat                                | Chiqishi kerak          |
| ------------------------------------ | ----------------------- |
| `config.json` yo'q                   | `config.json topilmadi` |
| `config.json` ichidagi JSON buzilgan | `config.json buzilgan`  |

Yordam: faylni o'qish va `JSON.parse` ni alohida-alohida `try/catch` ga oling. Birinchisi xato bersa, fayl yo'q: xabarni chiqaring va dastur shu yerda to'xtasin, ikkinchisiga o'tmasin. Ikkinchisi xato bersa, JSON buzilgan. Har holatda faqat bitta xabar chiqadi. O'zingizda sinash uchun faylni vaqtincha boshqa nomga o'zgartiring yoki ichidan bitta qavsni o'chiring, keyin asl holiga qaytaring.

6-topshiriq, `task6.js`. `data/todos.json` dagi vazifalar ro'yxatidan `data/todo-report.txt` matn faylini yarating. Bajarilgani `[x]`, bajarilmagani `[ ]` bilan belgilanadi, oxirgi qatorda nechtasi bajarilgani yoziladi. Konsolga `todo-report.txt yozildi` chiqsin.

```
[x] Uy vazifa
[ ] Sport
[x] Kitob o'qish
[ ] Xona yig'ish
Bajarildi: 2/4
```

Bonus, xohlaganlar uchun: 4-topshiriqda `counter.json` umuman bo'lmasa yoki ichi buzilgan bo'lsa, dastur yiqilmasin. Hisoblagich 0 dan boshlanib, `Tashriflar soni: 1` chiqsin va fayl yangidan yozilsin.

## Tekshirish va topshirish

```
node check.js
```

Oxirida `🏁 Natija: X/18` chiqadi. `check.js` loyihaning vaqtinchalik nusxasida ishlaydi va `data` ni o'zi tozalab oladi, shuning uchun 4-topshiriqni o'zingizda necha marta ishlatgan bo'lsangiz ham farqi yo'q.

Butun papkani zip qilib yuboring, ERP izohiga natija qatorini yozing, masalan `🏁 Natija: 15/18`.

O'tgan safar bir nechta arxivda `.js` fayllar bo'sh yoki umuman yo'q edi. Zip qilishdan oldin fayllarni saqlaganingizni (Ctrl+S) tekshiring. Kodsiz ish tekshirilmaydi. Darsda 3–4 kishidan o'z kodidagi istalgan qatorni tushuntirib berishni so'rayman.

**Muhim:** barcha o'zgaruvchi va funksiya nomlari ingliz tilida bo'lishi shart. Masalan, `oquvchilar` emas, `students`. O'zbekcha nomlar uchun ball kesiladi.
