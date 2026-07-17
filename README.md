# Basic form ✅

![Status](https://img.shields.io/badge/Status-Completed-success)
![License](https://img.shields.io/badge/License-MIT-yellow)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-CC6699?logo=sass&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)

![Education](https://img.shields.io/badge/Udemy-Course-A435F0?logo=udemy&logoColor=white)

Це проста форма з проєкту в рамках курсу ["WEB-разработчик"](https://www.udemy.com/course/webdeveloper/) на платформі Udemy.

## 🚀 Запуск проєкту локально

Щоб запустити цей проєкт на своєму комп'ютері, виконайте наступні команди у терміналі:

1. Встановіть залежності проєкту:
   ```bash
   npm install
   ```
2. Запустіть локальний сервер для розробки (з гарячим перезавантаженням HMR):
   ```bash
   npx vite
   ```
3. Для створення оптимізованої продакшн-збірки (файли зберуться у папку `dist`):
   ```bash
   npx vite build
   ```
4. Для локального попереднього перегляду готової збірки з папки `dist`:
   ```bash
   npx vite preview
   ```

## 📂 Структура проєкту

```text
├── dist/                   # Готова оптимізована збірка (створюється після build)
├── src/                    # Директорія з вихідними файлами (assets)
│   ├── font/               # Локальні шрифти (напр., fontello)
│   ├── img/                # Зображення розбиті по секціях (about, form, promo, works)
│   ├── js/                 # JavaScript файли (script.js)
│   ├── logo/               # Логотипи проєкту
│   └── sass/               # Струкутуровані SCSS стилі
│       ├── base/           # Змінні, міксини, анімації, базові стилі
│       ├── blocks/         # Стилі компонентів/секцій (header, footer, catalog, тощо)
│       ├── libs/           # Сторонні бібліотеки стилів
│       └── ui/             # Дрібні UI-елементи (кнопки, тайтли)
├── *.html                  # Окремі HTML-сторінки (index, about, blog, catalog, terms)
├── package.json            # Залежності та скрипти проєкту
├── postcss.config.js       # Налаштування PostCSS (pxtorem)
├── vite.config.js          # Конфігурація збирача Vite
└── README.md               # Документація (цей файл)
```

## 📄 Ліцензія

Цей проєкт поширюється за ліцензією MIT. Деталі можна знайти у файлі `LICENSE`.  
Copyright (c) 2026 Oleh Bondarenko

_Created by [Oleh Bondarenko](https://github.com/OlegBon)_
