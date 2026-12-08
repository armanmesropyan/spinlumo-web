# Spinlumo Web

Оригинальный адаптивный лендинг мобильного приложения Spinlumo. React, TypeScript, Vite; без UI-фреймворков, внешних шрифтов и библиотек анимации.

## Локальный запуск

Node.js 22 LTS, npm.

```sh
npm install
npm run dev
npm run build
npm run preview
```

Открыть адрес из терминала с путём `/spinlumo-web/`.

## Публикация на GitHub Pages

1. В GitHub открыть Settings → Pages → Build and deployment → Source → GitHub Actions.
2. Добавить файлы в репозиторий и отправить коммит в ветку main.
3. Дождаться успешного workflow Deploy GitHub Pages в Actions.

Сайт: https://armanmesropyan.github.io/spinlumo-web/

Privacy: https://armanmesropyan.github.io/spinlumo-web/privacy-policy/

Terms: https://armanmesropyan.github.io/spinlumo-web/terms-of-use/

Vite собирает три отдельных HTML-входа, поэтому прямые URL работают без SPA-редиректа или специального 404. Язык по умолчанию — армянский, сохраняется в localStorage.

## Источники и материалы

- Локальная копия мобильного репозитория: ../spinly, remote armanmesropyan/spinlumo, проверенный HEAD 3cb6b23.
- Тексты: README, src/app/teams.tsx, src/app/double-wheel.tsx, src/features, docs/privacy-policy.md, package.json, app.json.
- Логотип: assets/brand/ из мобильного проекта.
- public/screenshots/: восемь реальных снимков Android release из assets/website-screenshots/ мобильного проекта (1080 × 2400, английский, тёмная тема).
- Старые снимки с прежним логотипом не использованы.

## Перед релизом

- Проверить все переводы, заполнить TODO юридических документов в src/content.ts: имя издателя, email, дата, юрисдикция, права, возрастная политика; провести аудит SDK, сетевого поведения, бэкапов, разрешений и диагностики финальной сборки. Черновики не являются финальными юридическими документами.
- Добавить ссылки на магазины только после публикации приложения.
