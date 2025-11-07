# 🚀 Express.js Test API Demo

Bu loyiha **Express.js** va **Axios** yordamida `https://test.icorp.uz/interview.php` API bilan ishlashni ko‘rsatadi.  
U ikki bosqichdan iborat bo‘lgan test vazifani bajaradi:  
1. **POST** orqali xabar va callback URL yuborish  
2. Callback orqali kelgan ikkinchi kod qismini birinchi bilan birlashtirib, **GET** orqali yakuniy natijani olish  

---

## 🧩 Texnologiyalar

- [Node.js](https://nodejs.org)
- [Express.js](https://expressjs.com)
- [Axios](https://axios-http.com)
- [Ngrok](https://ngrok.com) — lokal serverni internetga ochish uchun

---

## ⚙️ O‘rnatish

```bash
# 1. Loyiha papkasiga kirish
cd project-folder

# 2. Kerakli kutubxonalarni o‘rnatish
npm install

# 3. Ngrok orqali serverni internetga ulash
ngrok http 3000

# 4. Serverni ishga tushirish
node app.js
