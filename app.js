// =================================================================================================

// 1-bo‘lim:
// let ,
// const ,
// var va o‘zgaruvchilar (1–5-masalalar)

// 1. Tug‘ilgan yil (o‘zgarmas qiymat): O‘quvchining tug‘ilgan yilini saqlash uchun o‘zgaruvchi
// yarating. Bu qiymat keyinchalik o‘zgarmasligi kerak. Qaysi kalit so‘zdan (
// let ,
// const yoki
// foydalanish to‘g‘ri? Sababini izohlang.

// ====>  Javob: const kalit so'zidan foydalanish ma'qul sababi o'zgarmaydi va qayta e'lon qilinmaydi

// ==================================================================================================

// 2. Do‘kondagi mahsulot soni: Do‘konda dastlab
// 15 ta olma bor edi. Xaridor
// 4 tasini oldi, keyin
// ombordan yana
// 10 ta keltirildi. Yakuniy olma sonini o‘zgaruvchida saqlang va qiymatini
// yangilang.

// let olma = 15;

// olma = olma - 4;
// olma = olma + 10;

// console.log(olma);

//==================================================================================================

// 3. O‘zgartirishga urinish:
// const pi = 3.14; deb e’lon qiling va keyingi qatorda
// deb qiymatini o‘zgartirib ko‘ring. Konsolda qanday xatolik (error) chiqadi?

// const pi = 3.14;

// pi = 3.15;

// console.log(pi);
// TypeError chiqadi

// ==================================================================================================

// 4. Eski usul (
// var ) va qayta e’lon qilish:
// pi = 3.15;
// var shahar = "Farg‘ona"; deb yozing va pastroqda
// yana
// var shahar = "Toshkent"; deb yozib ko‘ring. Bu holat
// let bilan qanday farq qiladi?

// var pi = 3.15;

// var shahar = "Farg'ona";

// var shahar = "Toshkent";

// console.log(shahar);

// Javob==> var da qayta e'lon qilish mumkin. let da qayta elon qilish mumkin emas

// ==================================================================================================

// 5. Profil ma’lumotlari: Foydalanuvchining ismi (
// "Aziza" ), yoshi (
// 17 ) va o‘qishga kirgan
// kirmagani (
// true ) uchun mos o‘zgaruvchilar yarating. Qaysi biri o‘zgarishi mumkin, qaysisi
// o‘zgarmas bo‘lishi kerak?

// const ism = "Aziza";
// let yosh = 17;
// const oqish = true;

// console.log(ism);
// console.log(yosh);
// console.log(oqish);

// ism va o'qishga kirganligi o'zgarmas qiymat ammo yoshi o'zgaradi

// =====================================================================================================

// 2-bo‘lim: Data Types — Ma’lumot turlari (6–10-masalalar)
// 6. Sonmi yoki matnmi? Quyidagi qiymatlarning ma’lumot turini aniqlang (
// "2026"
// 2026
// true
// "true"

// console.log(typeof "2026");
// console.log(typeof 2026);
// console.log(typeof true);
// console.log(typeof "true");

// "2026" — string (matn), chunki qo'shtirnoq ichida yozilgan.
// 2026 — number (son), chunki qo'shtirnoqsiz yozilgan.
// true — boolean (mantiqiy qiymat).
// "true" — string (matn), chunki qo'shtirnoq ichida yozilgan.

// ====================================================================================================

// 7. Bo‘sh quti (
// null vs
// typeof orqali tekshiring):
// undefined ): Bir o‘zgaruvchiga hech qanday qiymat bermay e’lon qiling (l et natija; ), ikkinchisiga esa let javob = null; deb yozing. Ikkalasining ma’lumot turi va ma’nosidagi farqni tushuntiring

// let natija;
// let javob = null;

// console.log(natija);
// console.log(javob);

// console.log(typeof natija);
// console.log(typeof javob);

//  let natija; — o'zgaruvchi yaratildi, lekin unga qiymat berilmadi. Uning qiymati undefined bo‘ladi.
// let javob = null; — o'zgaruvchiga ataylab bo'sh qiymat berildi.

// ====================================================================================================

// 8. Telefon raqami va narx: Telefon raqamini ( "+998901234567" ) va daftar narxini ( alohida o‘zgaruvchilarga saqlang. Nima uchun telefon raqamini matn ( saqlash qulayroq

// let telefon = "+998901234567";
// let narx = 15000;

// console.log(telefon);
// console.log(narx);

// Telefon raqami bilan matematik amallar bajarilmaydi.

// =======================================================================================================
//9.  Chiroq yoniq yoki o‘chiqligini bildiruvchi chiroqYoniq o‘zgaruvchisini yarating. Uning qiymatini avval false , keyin true qilib o‘zgartiring.

// let chiroqYoniq = false;

// console.log(chiroqYoniq);

// chiroqYoniq = true;

// console.log(chiroqYoniq);
// ===================================================================================================

// 10. Konsolga "5" + 3 va "53" bo‘ladi-yu, ikkinchisi 8 chiqadi?

// console.log("5" + 3);
// console.log(5 + 3);

// birinchisida matn qilib birlashtiryapti shuning uchun 53 chiqyapti

// ======================================================================================================
// 11.  Siz  25 000 so‘mga non, 18 000 so‘mga sut va oldingiz. Jami qancha pul sarflaganingizni 12 000 so‘mga qatiq + operatori yordamida hisoblang.

// let non = 25000;
// let sut = 18000;
// let qatiq = 12000;

// let jami = non + sut + qatiq;

// console.log(jami);
// Jami 55000

// ====================================================================================================================

// 12.  Sizda 100 000 so‘m bor  64 000 so‘mlik mahsulot xarid qildingiz. Sizga qancha qaytim qolishini - operatori bilan toping.

// let pul = 100000;
// let xarid = 64000;

// let qaytim = pul - xarid;

// console.log(qaytim);

// 36000

// ======================================================================================================================

// 13.  Bitta daftar 4 500 so‘m turadi. 7 ta daftar olsangiz, qancha to‘laysiz? (* operatoridan foydalaning).

// let daftarNarxi = 4500;
// let daftarSoni = 7;

// let jami = daftarNarxi * daftarSoni;

// console.log(jami);

// 31500

// =====================================================================================================================

// 14. 8 bo‘lakli pitsani 4 nafar do‘st teng bo‘lib yemoqchi. Har biriga necha bo‘lakda to‘g‘ri keladi? (/ operatori).

// let pitsa = 8;
// let dostlar = 4;

// let harBiriga = pitsa / dostlar;

// console.log(harBiriga);

// 2

// =================================================================================================================================

// 15. Biror butun son berilgan (masalan,  qoldiqni % operatori yordamida toping. Qoldiq 17 ). Shu sonni 2 ga bo‘lgandagi 0 bo‘lsa juft,1 bo‘lsa toq bo‘lishini tushuntiring.
// let son = 17;

// let qoldiq = son % 2;

// console.log(qoldiq);
// qoldiq 1 demak toq son
// ==================================================================================================================================

// 16. Kvadrat shaklidagi xonaning bir tomoni 6 metr. Xonaning yuzasini (6*6 )yoki** daraja operatori yordamida) hisoblang.

// let tomon = 6;

// let yuza = tomon * tomon;

// console.log(yuza);

// let tomon = 6;

// let yuza = tomon ** 2;

// console.log(yuza);
// Natija 36

// ==================================================================================================================================

// 17. 135 daqiqa necha soat-u necha daqiqa bo‘ladi? Bo‘lish ( / ) va qoldiq (%) operatorlaridan foydalanib toping.

// let daqiqa = 135;

// let soat = (daqiqa - (daqiqa % 60)) / 60;
// let qoldiq = daqiqa % 60;

// console.log(soat);
// console.log(qoldiq);
// 2soat 15 daqiqa

// ======================================================================================================================================

// 18. 200 000 so‘mlik futbolkaga 15% chegirma berildi. Chegirma summasini va yakuniy to‘lov summasini arifmetik operatorlar yordamida hisoblang.

// let narx = 200000;
// let chegirma = 15;

// let chegirmaSummasi = narx * chegirma / 100;
// let yakuniyNarx = narx - chegirmaSummasi;

// console.log(chegirmaSummasi);
// console.log(yakuniyNarx);

// chegirma 30000
// narxi 170000

// ======================================================================================================================================

// 19. Bir kunda avtobusga borish-kelish uchun 4 000 so‘m ketadi. O‘quvchi 5 kun o‘qishga borsa, bir haftada jami qancha yo‘l haqi sarflaydi?

// let kunlikYolHaqi = 4000;
// let kunlar = 5;

// let jami = kunlikYolHaqi * kunlar;

// console.log(jami);
// 20000

// ========================================================================================================================================

// 20. 23 ta konfetni 
// 5 ta bolaga teng bo‘lib bering. Har bir bolaga nechta konfet
// tegadi va ortiqcha nechta konfet qoladi?

// let konfet = 23;
// let bola = 5;

// let harBiriga = (konfet - (konfet % bola)) / bola;
// let qoldiq = konfet % bola;

// console.log(harBiriga);
// console.log(qoldiq);
// 4tadan tegadi 3ta qoladi