# QADAM — «Білімге бастар ойын жолы»
Статикалық сайт (HTML/CSS/JS). Ортақ рейтинг пен топтық бөлмелер үшін тегін Firebase Realtime Database қолданылады (SDK керек емес, тек REST).

## Файлдар
index.html · style.css · config.js · data.js · fx.js (3D, анимация, тақырып) · app.js (маршруттар, ойын, QR, дерекқор)

## 1. Ортақ дерекқорды қосу (рейтинг барлық құрылғыда көрінуі үшін)
1. https://console.firebase.google.com → Add project (Analytics керек емес).
2. Build → **Realtime Database** → Create database → аймақты таңдаңыз → «Start in test mode».
3. Rules қойындысына жазып, Publish басыңыз:
   `{ "rules": { ".read": true, ".write": true } }`
4. Data қойындысының жоғарғы жағындағы URL-ді көшіріңіз (`https://....firebasedatabase.app`).
5. `config.js` ішінде `FIREBASE_DB_URL` мәніне қойыңыз, `TEACHER_PASSWORD` өзгертіңіз.
Енді студенттердің нәтижелері, топтық бөлмелер және оқытушы қосқан сұрақтар барлық құрылғыларға ортақ.
Ескерту: ашық rules + браузердегі құпиясөз — оқу демосына жеткілікті, бірақ нақты қорғаныс емес. Іс жүзінде қолданар алдында Firebase Authentication қосыңыз.

## 2. Жергілікті іске қосу
`python3 -m http.server 8000` → http://localhost:8000 (камера үшін https немесе localhost). Бұл адрес жария емес.

## 3. GitHub-қа жүктеу
git init && git add . && git commit -m "QADAM" && git branch -M main
git remote add origin https://github.com/USERNAME/qadam.git && git push -u origin main

## 4. Деплой
**GitHub Pages:** Settings → Pages → Branch: main, / (root). Адрес: https://USERNAME.github.io/qadam/
**Netlify:** app.netlify.com/drop — папканы сүйреп тастаңыз (build командасы жоқ).

## 5. QR үшін жария домен
`config.js` → `PUBLIC_BASE_URL: "https://USERNAME.github.io/qadam/"`. Сілтеме түрі: `<BASE>/#/levels?subject=math` (math, info, phys, kaz, eng, hist).

## Оқытушы панелі
Мәзірдегі «Оқытушы» → құпиясөз → барлық студенттердің нәтижесі (топ бойынша сүзгі, жою), сұрақ қосу/өзгерту/жою, бөлме құру, QR-кодтар.
