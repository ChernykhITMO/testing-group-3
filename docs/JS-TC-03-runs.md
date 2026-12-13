# Прогоны JS-TC-03 и текущего набора команды

Чагин Семен, 13 декабря 2026 года, время московское (UTC+03:00).
Ветка `codex/js-tc-03-successful-login`, исходная ревизия команды —
`9caaa239c3cf5295d6b6c0291d0493d05df9558c` плюс тест из этой ветки.
Код тестов и конфигурация между четырьмя запусками не изменялись.

## Окружение

- macOS 26.6 (25G72), arm64.
- Docker CLI 29.2.1 / Engine 29.2.0, Colima, контекст `colima`.
- Juice Shop 20.5.0, контейнер `pr7-juice-shop`, `http://localhost:3001`.
- Образ `bkimminich/juice-shop@sha256:4ad6595d7d2163136f8e54aaf6a38dea37aa1d470f46cd4da1160e659f6ccccd`.
- Node.js 26.5.0, npm 11.17.0, Playwright 1.66.0 из `package-lock.json`.
- Chromium Headless Shell 160.0.8195.19 (Playwright build 1259),
  окно 1280 × 720, английский интерфейс.
- Один worker, retries = 0. Все команды выполнены из корня репозитория.

На этом компьютере Node.js из Homebrew выбирался префиксом
`env PATH=/opt/homebrew/bin:$PATH`. Это настройка локального окружения,
а не обязательный путь для других участников.

## Команды

Сначала проверил самостоятельный запуск JS-TC-03 дважды, затем дважды
подряд запустил весь доступный набор. Каждый отчёт сохранялся в свой
каталог, поэтому следующие запуски не перезаписывали предыдущие.

```bash
env PATH=/opt/homebrew/bin:$PATH PLAYWRIGHT_HTML_OUTPUT_DIR=reports/alligator165/single-1 npm test -- -g JS-TC-03
env PATH=/opt/homebrew/bin:$PATH PLAYWRIGHT_HTML_OUTPUT_DIR=reports/alligator165/single-2 npm test -- -g JS-TC-03
env PATH=/opt/homebrew/bin:$PATH PLAYWRIGHT_HTML_OUTPUT_DIR=reports/alligator165/run-1 npm test
env PATH=/opt/homebrew/bin:$PATH PLAYWRIGHT_HTML_OUTPUT_DIR=reports/alligator165/run-2 npm test
```

## Результаты

| Набор | Прогон / HTML-отчёт | Начало, МСК | Прошло | Упало | Пропущено | Время | Код завершения |
|---|---|---|---:|---:|---:|---:|---:|
| JS-TC-03 | [1](../reports/alligator165/single-1/index.html) | 12:04:55 | 1 | 0 | 0 | 11,3 с | 0 |
| JS-TC-03 | [2](../reports/alligator165/single-2/index.html) | 12:05:24 | 1 | 0 | 0 | 8,2 с | 0 |
| Весь доступный набор | [1](../reports/alligator165/run-1/index.html) | 12:05:43 | 4 | 0 | 0 | 10,0 с | 0 |
| Весь доступный набор | [2](../reports/alligator165/run-2/index.html) | 12:06:15 | 4 | 0 | 0 | 10,0 с | 0 |

В общий набор входили JS-TC-01, JS-TC-02-A, JS-TC-02-C и JS-TC-03.
JS-TC-02-B на момент проверки ещё не был добавлен в репозиторий команды;
после его добавления нужно выполнить два полных прогона уже пяти тестов.
JS-TC-04 остаётся ручным и не считается пропущенным автотестом.

Все четыре запуска прошли на одном работающем экземпляре магазина.
Контейнер не перезапускался, база, учётные записи и состояние магазина
вручную не очищались. Playwright создавал отдельный гостевой контекст
для каждого теста, а JS-TC-03 — дополнительный контекст для регистрации.

В первом общем прогоне JS-TC-03 создал пользователя
`pr7.tc03.7117702a-666f-4637-bd49-8373e41e215f@example.test`,
во втором — `pr7.tc03.ea8a4adf-a3d2-45fe-b24b-a8bded1d2cab@example.test`.
Это вымышленные адреса. Они сохранены в шагах HTML-отчётов и подтверждают,
что тест не переиспользовал учётку предыдущего запуска.

Падений, пропусков и нестабильных повторных попыток не было. Результаты
внутри каждой пары совпали. Время одиночных запусков отличается;
причина отдельно не исследовалась, функциональный результат одинаковый.
Предупреждение Node.js о сочетании `NO_COLOR` и `FORCE_COLOR` относилось
к оформлению вывода и не сопровождалось падением тестов.

## Просмотр сохранённых отчётов

```bash
npx playwright show-report reports/alligator165/single-1
npx playwright show-report reports/alligator165/single-2
npx playwright show-report reports/alligator165/run-1
npx playwright show-report reports/alligator165/run-2
```

Запускайте по одной команде; перед следующей остановите сервер Ctrl+C.
