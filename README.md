# Utils

Набор утилит для анализа и изучения: протоколов, бинарных данных и кодировок.
Всё работает в браузере, введённые данные никуда не отправляются.

Онлайн: <https://wizardjedi.github.io/utils/>

## Разделы

- **Smpp decoder** (`/smpp-decode`) — разбор SMPP PDU по полям. Принимает чистый hex, `0x..`, дампы Wireshark и `tcpdump -X`.
  Подсвечивает поля в hex, проверяет `command_length`, умеет работать с GSM7 в упакованном виде, содержит примеры пакетов.
  Результат можно скопировать как JSON, таблицу или hex, либо скачать как **PCAP** (один TCP-сегмент
  `1.1.1.1:50000 → 2.2.2.2:2775`, Wireshark распознаёт его как SMPP). Пакет и настройки сохраняются в `#hash`, поэтому на разбор можно дать ссылку.
- **Hex-dump** (`/hex-dump`) — разбор hex-дампа и выгрузка байтов в код на разных языках (Java, JavaScript, TypeScript, Go, Python, PHP, Erlang).
- **Encodings** (`/encoding/*`) — таблицы символов GSM 03.38, Latin-1, CP1251 и UCS-2, карточка символа и проверка текста.

## Разработка

Требуется Node.js 22 или новее.

```bash
npm install
npm run dev        # dev-сервер Vite
npm run typecheck  # проверка типов
npm run build      # tsc + vite build в build/, плюс копия index.html в 404.html
npm run preview    # просмотр собранной версии
```

Зависимость `js-smpp` подключается как локальный пакет (`file:../js-smpp`), поэтому репозиторий
[js-smpp](../js-smpp) должен лежать рядом и быть собран (`dist/`).

### Примеры пакетов

Примеры SMPP хранятся в `src/examples.json` и генерируются из тестовых фикстур `js-smpp`:

```bash
npm run examples                    # берёт ../js-smpp
npm run examples -- path/to/js-smpp
```

## Публикация

Приложение публикуется на GitHub Pages (`base: /utils/`):

```bash
npm run deploy     # build + gh-pages -d build
```

Страница `404.html` — копия `index.html`: так прямые ссылки на разделы (`/utils/smpp-decode`) работают без серверного роутинга.

## Стек

React 19, React Router 7, TypeScript, Vite, Bootstrap 5.
