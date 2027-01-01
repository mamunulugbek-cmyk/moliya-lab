# Moliya Lab: ishlash qoidalari
Bitta `index.html` (oddiy JavaScript, React yo'q). Javoblar o'zbek tilida (lotin), qisqa. `main` = talabalar versiyasi.

## Sifat andozasi (har bir yangi oyna va o'zgarishda)
- Effektlar `fx.js` da (GSAP), ilova mantig'idan alohida. Yangi oyna `show()` / `card()` orqali chizilsa, effektni o'zi oladi.
- Effekt ma'noga xizmat qilsin: kirish, raqam o'sishi, natija. 0,3-0,9 s, tugmani kutdirmasin.
- Oxirida asl matn va ko'rinish aynan qaytsin (`clearProps`, `nodeValue=text`).
- Vaqtli nazorat oynasida effekt yo'q.
- "Harakatni kamaytirish" yoqilsa yoki kutubxona yuklanmasa, ilova effektsiz to'liq ishlasin.
- Lenis faqat sichqonchali kompyuterda.
- Kutubxona faqat haqiqiy foyda bersa qo'shiladi: aniq versiya, `vendor/` ichida, litsenziyasi tekshirilgan. React Bits kabi to'plamlardan g'oya olinadi, og'ir fon effektlari (Aurora, Particles) olinmaydi.

## Chiqarishdan oldin
1. `node test/fx.js`: to'rt holat (telefon, kompyuter, kam harakat, GSAP'siz) xatosiz.
2. 390px skrinshotni ko'zdan kechirish.
3. Katta o'zgarish alohida tarmoqda; `main` ga egasi rozi bo'lgach.
4. Ombor ochiq: parol, talaba ma'lumoti va maxfiy kalit yozilmaydi.
