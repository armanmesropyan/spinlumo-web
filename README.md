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

- Перед загрузкой AAB повторить аудит финальной сборки и сверить Data safety с опубликованной политикой.
- Добавить ссылки на магазины только после публикации приложения.


## Аудит перед публикацией Google Play (09.12.2026)

- Проверены локальные исходники ../spinly (HEAD 0b89b75 и текущие незакоммиченные изменения), package.json, lockfile, AndroidManifest, merged/packaged manifest, доступный release APK через aapt dump permissions.
- APK: com.spinlumo.app; INTERNET, ACCESS_NETWORK_STATE, MODIFY_AUDIO_SETTINGS, VIBRATE, WAKE_LOCK и внутреннее разрешение динамического приёмника. Android allowBackup=true; Expo Updates отключён. Перепроверить именно загружаемый AAB.
- SQLite хранит колёса, настройки, сессии команд и историю (до 1000 результатов на колесо). Буфер: проверка наличия текста при открытии диалога, чтение по нажатию. Датчик движения обрабатывается локально. Sharing: системное меню, временный PNG в кэше, очистка best-effort. В приложении нет регистрации; в проверенном коде и зависимостях не обнаружены интеграции рекламы, аналитики или собственных серверов. Динамический сетевой аудит финальной сборки не проводился.
- Privacy Policy и Terms: src/legal.ts, EN/RU/HY; параметры подтверждены владельцем: Arman Mesropyan, spinlumo@gmail.com, 13+, Армения, первый релиз бесплатный без рекламы и покупок, переписка до 12 месяцев, дата 09.12.2026.
- В мобильном приложении src/features/legal.ts: PRIVACY_URL пока пуст; перед релизом установить https://armanmesropyan.github.io/spinlumo-web/privacy-policy/ и согласовать текст privacyText во всех языках. Мобильный проект не изменён.
- Play Console: проверить аудиторию, Ads, Data safety и заполнить ссылку на опубликованную Privacy Policy. Локальная обработка и ожидаемая отправка по инициативе пользователя имеют исключения в Data safety; отдельно проверить резервное копирование, финальный AAB и SDK. Не заявлять отсутствие сбора без проверки фактического релиза.
- Официальные требования: https://support.google.com/googleplay/android-developer/answer/10144311 и https://support.google.com/googleplay/android-developer/answer/10787469 .
