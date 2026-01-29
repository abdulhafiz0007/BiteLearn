# Loyiha Talablari (PRD)

## 1. Loyiha Tavsifi (Project Overview)
Ushbu loyiha maktab o‘quvchilari va mustaqil o‘rganuvchilar uchun mo‘ljallangan adaptiv ta’lim platformasidir. Tizim matematika, fizika va IT fanlarini sun’iy intellekt (yoki algoritmik mantiq) yordamida shakllantirilgan shaxsiy o‘quv rejasi, interaktiv video darslar va gamification elementlari orqali o‘rgatadi.

Asosiy muammo: o‘quvchilarda tizim yo‘qligi, zerikish va motivatsiya yetishmasligi.

Yechim: "Bite-sized" (qisqa) kontent, o‘yin mexanikasi va moslashuvchan o‘quv rejasi.

## 2. Biznes Maqsadlar (Business Goals)
- **BG-01 (Engagement):** Kunlik faollik (DAU)ni oshirish va drop-off < 20% (gamification yordamida).
- **BG-02 (Retention):** 30 kunlik retention ≥ 40%.
- **BG-03 (Completion):** Kurs tugatish darajasini an’anaviy online kurslarga nisbatan 2x oshirish.
- **BG-04 (Accessibility):** Past internet tezliklarida ham barqaror ishlash.

## 3. Funksional Talablar (Functional Requirements)
Tizim quyidagi modullardan iborat bo‘ladi:

### 3.1 Onboarding & Personalization
- **FR-01:** Ro‘yxatdan o‘tishda foydalanuvchidan qiziqqan fanlari (Matematika, Fizika, IT) va bilim darajasini (boshlang‘ich, o‘rta, yuqori) so‘rash.
- **FR-02 (Diagnostic Test):** Kirish testi (10-15 savol) orqali haqiqiy bilimni aniqlash.
- **FR-03 (Avtomatik O‘quv Reja):** Kirish ma’lumotlari asosida kunlik/haftalik Study Plan generatsiya qilish.
- **FR-04 (Rejani Moslashtirish, Edge Case):** Agar foydalanuvchi 3 kun tizimga kirmasa, "Smart Reschedule" rejani yangilab o‘tkazib yuborilgan mavzularni keyingi kunlarga taqsimlashi kerak.

### 3.2 Video Learning Module
- **FR-05:** Video darslar 5–10 daqiqalik micro-learning formatida bo‘lishi kerak.
- **FR-06 (Adaptive Bitrate):** Pleer internet tezligini aniqlab sifatni 144p–1080p orasida avtomatik o‘zgartiradi; juda sekin internetda faqat audio rejimi.
- **FR-07:** Videoni to‘xtatish, 10s orqaga qaytarish va tezlikni o‘zgartirish (1.25x, 1.5x, 2x) funksiyalari.

### 3.3 Assessment & Testing
- **FR-08:** Har bir video tugagandan so‘ng 3–5 ta mini-quiz chiqishi.
- **FR-09:** Mavzu oxirida yakuniy (unit) test bo‘lishi.
- **FR-10 (State Preservation):** Test ishlash jarayonida ilova yopilsa yoki internet uzilsa, oxirgi javob saqlanib qoladi va foydalanuvchi qaytganda davom etadi.
- **FR-11:** Noto‘g‘ri javobda to‘g‘ri javob va qisqacha izoh ko‘rsatiladi.

### 3.4 Gamification & Motivation
- **FR-12 (XP & Levels):** Har bir ko‘rilgan video va to‘g‘ri javob uchun XP berilib daraja oshadi.
- **FR-13 (Streak):** Ketma-ket kunlar uchun streak koʻrsatkichi (olov belgisi).
- **FR-14 (Streak Freeze):** Ballar evaziga streakni bir kun muzlatish imkoniyati.
- **FR-15 (Badges):** Maxsus yutuqlar uchun nishonlar (masalan, "7 kunlik streak").

### 3.5 Progress & Dashboard
- **FR-16:** Asosiy ekranda "Bugungi reja", umumiy progress (%) va joriy streak ko‘rinishi.
- **FR-17:** Foydalanuvchi kuchli va kuchsiz mavzularini analitikada ko‘ra olishi.

## 4. Nomoddiy Talablar (Non-Functional Requirements)

### 4.1 Performance
- **NFR-01:** App yoki veb sahifalar 4Gda 2 soniyadan kam yuklanishi kerak.
- **NFR-02:** Video buffering (play bosilgandan boshlanishigacha) 3 soniyadan oshmasligi.

### 4.2 Scalability
- **NFR-03:** Concurrent users: 10,000 aktiv foydalanuvchini qo‘llab-quvvatlash.

### 4.3 Usability
- **NFR-04:** UI/UX "Mobile-First" prinsipi.
- **NFR-05:** Maktab o‘quvchilari uchun tushunarli, yorqin va intuitiv interfeys (maks 3 click qoidasi).

### 4.4 Security
- **NFR-06:** Foydalanuvchi ma’lumotlari shifrlangan holda saqlanishi (GDPR mos).
- **NFR-07:** Sessiyalar JWT bilan ta’minlanishi.

## 5. Foydalanuvchi Rollari (User Roles)
- **Student (O‘quvchi):** Kurslarga yozilish, video ko‘rish, test ishlash, yutuqlarni ko‘rish, profil tahriri.
- **Admin:** Foydalanuvchilarni boshqarish, kontent yuklash, analitika va tizim sozlamalari.
- **Content Manager:** Video, test va matnlarni tizimga kiritish, o‘quv reja shablonlari yaratish.

## 6. Taxminlar va Cheklovlar (Assumptions & Constraints)
### Assumptions
- Foydalanuvchilarda kamida Android 8.0 yoki iOS 13.0.
- Barcha video va test kontenti launchgacha Content Team tomonidan tayyorlanadi.
- Ro‘yxatdan o‘tishda telefon raqam yoki Google account ishlatiladi.

### Constraints
- Offline rejim MVPda to‘liq qo‘llab-quvvatlanmaydi (faqat keshlangan testlar).
- MVP vaqt: 3 oy ichida bozorga chiqishi kerak.
- Dastlabki til: O‘zbek tili.

## 7. Qabul Qilish Mezonlari (Acceptance Criteria)
Talablar bajarilgan hisoblanadi agar:
- Foydalanuvchi fan tanlab, shaxsiy rejasini ko‘ra olsa.
- Video past tezlikdagi internetda (masalan, 3G) uzilishsiz o‘ynasa (yoki audio rejim mavjud bo‘lsa).
- Test yechilayotganda ilova yopilsa, qaytganda jarayon saqlanib qolsa.
- Foydalanuvchi ketma-ket 3 kun kirganda "Streak: 3" yozuvi paydo bo‘lsa.
- Uzoq vaqt kirmagan foydalanuvchiga kirganda "Welcome back! Let's adjust your plan" xabari va yangilangan reja taqdim etilsa.

---
## Next Steps
- Ingliz tiliga tarjima qilish va PRD_en.md yaratish.
- Minimal README va loyiha eksporti (PDF/Markdown) taklif qilish.

Agar xohlasangiz, men hozir PRDning inglizcha versiyasini yaratib `PRD_en.md` qo'shaman.
