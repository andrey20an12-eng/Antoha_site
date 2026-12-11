#!/bin/sh
# Запуск: сервер применяет миграции базы при старте (prodMigrations),
# затем пересобираем статичные страницы, чтобы они взяли данные из базы.
set -e
node server.js &
PID=$!

if [ -n "$REVALIDATE_SECRET" ]; then
  (
    for i in $(seq 1 60); do
      if wget -q -O /dev/null http://127.0.0.1:3000/robots.txt 2>/dev/null; then
        # первый запрос к CMS инициализирует Payload и прогоняет миграции
        wget -q -O /dev/null http://127.0.0.1:3000/api/settings 2>/dev/null || true
        wget -q -O /dev/null --post-data '' "http://127.0.0.1:3000/revalidate?secret=$REVALIDATE_SECRET" \
          && echo "[entrypoint] страницы пересобраны с данными из базы"
        break
      fi
      sleep 2
    done
  ) &
fi

trap 'kill -TERM $PID' TERM INT
wait $PID
