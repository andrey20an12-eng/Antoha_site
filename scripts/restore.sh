#!/usr/bin/env bash
# Восстановление из архива backup.sh (на этом же или на новом сервере)
# Запуск: ./scripts/restore.sh backups/antoha-20261211-2300.tar.gz
set -euo pipefail
cd "$(dirname "$0")/.."
ARCHIVE="${1:?Укажите архив: ./scripts/restore.sh backups/antoha-....tar.gz}"
TMP=$(mktemp -d)
tar xzf "$ARCHIVE" -C "$TMP"

if [[ ! -f .env ]]; then
  cp "$TMP/env" .env && chmod 600 .env
  echo "→ .env взят из архива. Если меняется домен — поправьте DOMAIN и SITE_URL в .env."
fi
set -a; source .env; set +a

echo "→ запускаю базу"
docker compose up -d db
until docker compose exec -T db pg_isready -U "${POSTGRES_USER:-antoha}" -d "${POSTGRES_DB:-antoha}" >/dev/null 2>&1; do sleep 2; done

echo "→ восстанавливаю базу"
docker compose exec -T db pg_restore -U "${POSTGRES_USER:-antoha}" -d "${POSTGRES_DB:-antoha}" --clean --if-exists --no-owner < "$TMP/db.dump"

echo "→ собираю образ сайта"
docker compose build app

echo "→ восстанавливаю файлы"
docker compose run --rm --no-deps -T --entrypoint sh app -c 'rm -rf /app/media/* && tar xzf - -C /app/media' < "$TMP/media.tar.gz"

rm -rf "$TMP"
docker compose up -d
echo "✓ восстановлено. Проверьте: curl -I http://127.0.0.1:3000"
