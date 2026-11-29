# FA Тренажёр (мобильное приложение)

Приложение для подготовки к экзамену ACCA Financial Accounting. Выросло из оффлайн-тренажёра
`acca-f3-trainer.html`: его движок и контент перенесены без переписывания, вокруг них строится
приложение для Android, iPhone и веба (Windows).

## Структура

- `packages/engine` — движок вопросов из исходного HTML: генератор с seed, 25 тем, ~196 ручных
  вопросов, 95 шаблонов задач, теория, глоссарий, формулы, IFRS vs НСБУ.
  `tools/extract.py` — разовый перенос кода из HTML. Тесты генерируют все 7 000 вопросов пулов.
- `app` — приложение на Expo (React Native, TypeScript, Expo Router): «Сегодня», темы,
  практика, прогресс с автосохранением и интервальными повторениями.

## Команды

```
cd packages/engine && npm test        # проверка всех вопросов
cd app && npm install && npx expo start   # запуск (Android: Expo Go или сборка, веб: клавиша w)
cd app && npx tsc --noEmit            # проверка типов
cd app && npx expo export --platform web  # веб-сборка
```

План и требования: `PROMPT.md` в файлах проекта.
