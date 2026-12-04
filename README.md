# QADAM — «Білімге бастар ойын жолы»
Статикалық сайт (HTML/CSS/JS, localStorage). Сервер де, аккаунт та керек емес.

## Құрылым
index.html · style.css (responsive қоса) · config.js (**PUBLIC_BASE_URL**) · data.js (сұрақтар) · app.js (бет маршруттары, ойын, QR, localStorage)

## Жергілікті іске қосу
`python3 -m http.server 8000` → http://localhost:8000 (камера үшін https немесе localhost керек). Бұл адрес жария емес — QR тек деплойдан кейін барлығына жұмыс істейді.

## GitHub-қа жүктеу
git init && git add . && git commit -m "QADAM" && git branch -M main
git remote add origin https://github.com/USERNAME/qadam.git && git push -u origin main

## Деплой
**GitHub Pages:** Settings → Pages → Branch: main, / (root) → Save. Адрес: https://USERNAME.github.io/qadam/
**Netlify:** app.netlify.com/drop — папканы сүйреп тастаңыз (немесе GitHub репозиторийін қосыңыз; build командасы жоқ, publish directory = `.`).

## QR үшін жария доменді орнату
config.js ішінде: `PUBLIC_BASE_URL: "https://USERNAME.github.io/qadam/"` → сақтап, қайта жүктеңіз. Барлық QR сілтемелері осыдан жасалады: `<BASE>/#/levels?subject=math` (hash-маршрут GitHub Pages пен Netlify-да қосымша баптаусыз жұмыс істейді). Пән id-лары: math, info, phys, kaz, eng, hist. Әр QR-ды телефонмен тексеріңіз.

## Шектеулер
Топтық бөлмелер — жергілікті демо (localStorage); құрылғылар арасында синхрондау үшін сервер (Firebase/Supabase) қажет.
