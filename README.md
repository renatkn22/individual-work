<div align="center">

# 🌱 Довідник сортів рослин

**Вебзастосунок для зберігання інформації про сорти культур, їхні характеристики та рекомендовані зони вирощування**

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%208-47A248?logo=mongodb&logoColor=white)

</div>

---

## 📖 Про проєкт

Застосунок працює як електронний довідник сортів сільськогосподарських культур. Він дозволяє:

- зберігати сорти з детальними характеристиками (вегетація, врожайність, стійкість до морозу, посухи та хвороб);
- вказувати **рекомендовані зони вирощування** для кожного сорту;
- шукати сорти за назвою та фільтрувати за культурою і зоною;
- додавати, редагувати й видаляти записи через веб-інтерфейс або REST API.

## ✨ Можливості

| | |
|---|---|
| 🔍 **Пошук і фільтри** | За назвою, культурою та зоною вирощування |
| 📝 **CRUD** | Повний набір операцій: створення, читання, оновлення, видалення |
| ✅ **Валідація** | Перевірка даних на рівні схеми Mongoose, зрозумілі повідомлення про помилки |
| 🚫 **Захист від дублів** | Пара «культура + назва» унікальна |
| 📄 **Пагінація** | Параметри `page` і `limit` у API |
| 🌗 **Світла й темна тема** | Підлаштовується під налаштування системи |

## 🧰 Технології

- **Backend:** Node.js, Express.js
- **База даних:** MongoDB + Mongoose
- **Frontend:** HTML, CSS, JavaScript без фреймворків і збірки

## 📁 Структура проєкту

```
plant-varieties/
├── models/
│   └── Variety.js        # схема та модель сорту
├── routes/
│   └── varieties.js      # REST-маршрути /api/varieties
├── public/
│   └── index.html        # веб-інтерфейс
├── server.js             # точка входу, підключення до MongoDB
├── seed.js               # наповнення бази тестовими даними
├── package.json
├── .env.example          # шаблон налаштувань
└── README.md
```

## 🚀 Швидкий старт

### Вимоги

- [Node.js](https://nodejs.org/) 18 або новіша версія
- MongoDB: локальна ([Community Server](https://www.mongodb.com/try/download/community)) або хмарна ([Atlas](https://www.mongodb.com/atlas))

### Встановлення

```bash
# 1. Встановити залежності
npm install

# 2. Створити файл налаштувань (необов'язково)
cp .env.example .env          # Windows PowerShell: Copy-Item .env.example .env

# 3. Наповнити базу тестовими даними (необов'язково)
npm run seed

# 4. Запустити застосунок
npm start
```

Відкрийте в браузері: **http://localhost:3000**

Для розробки з автоперезапуском використовуйте `npm run dev`.

### Налаштування (`.env`)

| Змінна | Опис | За замовчуванням |
|---|---|---|
| `PORT` | Порт сервера | `3000` |
| `MONGO_URI` | Рядок підключення до MongoDB | `mongodb://127.0.0.1:27017/plant_varieties` |

Для MongoDB Atlas вставте свій рядок підключення, наприклад:
`MONGO_URI=mongodb+srv://користувач:пароль@cluster.mongodb.net/plant_varieties`

## 🗃️ Модель даних

| Поле | Тип | Опис |
|---|---|---|
| `name` | String, обов'язкове | Назва сорту |
| `crop` | String, обов'язкове | Культура (пшениця, томат тощо) |
| `description` | String | Короткий опис |
| `originator` | String | Оригінатор сорту |
| `registeredYear` | Number | Рік реєстрації (1900–2100) |
| `characteristics.ripeningDays` | Number | Тривалість вегетації, днів |
| `characteristics.yieldTonsPerHa` | Number | Потенційна врожайність, т/га |
| `characteristics.heightCm` | Number | Висота рослини, см |
| `characteristics.frostResistance` | Number 1–5 | Морозостійкість |
| `characteristics.droughtResistance` | Number 1–5 | Посухостійкість |
| `characteristics.diseaseResistance` | [String] | Стійкість до хвороб |
| `zones` | [String] | Рекомендовані зони вирощування |
| `createdAt`, `updatedAt` | Date | Додаються автоматично |

**Доступні зони:**

| Значення | Зона |
|---|---|
| `Polissya` | Полісся |
| `Forest-Steppe` | Лісостеп |
| `Steppe` | Степ |
| `Carpathians` | Карпати |
| `South` | Південь |

> Список зон задається константою `ZONES` у `models/Variety.js`, його легко змінити.

## 🔌 REST API

Базовий шлях: `/api/varieties`

| Метод | Шлях | Опис | Коди відповіді |
|---|---|---|---|
| `GET` | `/` | Список сортів | 200 |
| `GET` | `/meta/filters` | Доступні культури та зони | 200 |
| `GET` | `/:id` | Один сорт | 200, 400, 404 |
| `POST` | `/` | Створити сорт | 201, 400, 409 |
| `PUT` | `/:id` | Оновити сорт | 200, 400, 404, 409 |
| `DELETE` | `/:id` | Видалити сорт | 204, 400, 404 |

### Параметри списку

| Параметр | Опис | Приклад |
|---|---|---|
| `q` | Пошук за частиною назви | `q=поді` |
| `crop` | Точна назва культури | `crop=Кукурудза` |
| `zone` | Зона вирощування | `zone=Steppe` |
| `page` | Номер сторінки (від 1) | `page=2` |
| `limit` | Записів на сторінці (1–100, за замовчуванням 20) | `limit=10` |

### Приклади запитів

**Отримати сорти для степової зони:**
```bash
curl "http://localhost:3000/api/varieties?zone=Steppe"
```

**Відповідь:**
```json
{
  "items": [ { "_id": "...", "name": "Слобожанський", "crop": "Соняшник", "zones": ["Steppe", "South"] } ],
  "total": 3,
  "page": 1,
  "pages": 1
}
```

**Створити сорт:**
```bash
curl -X POST http://localhost:3000/api/varieties \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Золотий колос",
    "crop": "Пшениця озима",
    "characteristics": { "yieldTonsPerHa": 7.8, "frostResistance": 4 },
    "zones": ["Forest-Steppe"]
  }'
```

**Помилка валідації (400):**
```json
{ "error": "Назва обов'язкова" }
```

## 🛠️ Можливі проблеми

| Помилка | Причина та рішення |
|---|---|
| `Cannot find module './models/Variety'` | Файли лежать не в тих папках. Перевірте структуру проєкту (див. вище) |
| `ECONNREFUSED 127.0.0.1:27017` | MongoDB не запущена. Запустіть службу або вкажіть Atlas у `MONGO_URI` |
| `EADDRINUSE: address already in use` | Порт зайнятий. Змініть `PORT` у `.env` |
| `Такий сорт для цієї культури вже існує` | Спроба створити дублікат пари «культура + назва» |

## 🗺️ Ідеї для розвитку

- [ ] Авторизація для редагування записів
- [ ] Імпорт та експорт у CSV
- [ ] Завантаження зображень сортів
- [ ] Docker Compose з MongoDB
- [ ] Карта зон вирощування

---

<div align="center">Зроблено з 🌿 на Express.js та MongoDB</div>
