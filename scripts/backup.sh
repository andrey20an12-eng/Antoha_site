#!/usr/bin/env bash
# Полный бэкап сайта в один архив: база + загруженные файлы + .env
# Запуск: ./scripts/backup.sh            → backups/antoha-ГГГГММДД-ЧЧММ.tar.gz
# Ежедневно (cron): 30 4 * * * cd /opt/antoha-site && ./scripts/backup.sh --keep 14 >> backups/backup.log 2>&1
set -euo pipefail
cd "$(dirname "$0")/.."

KEEP=0
[[ "${1:-}" == "--keep" ]] && KEEP="${2:-14}"

set -a; source .env; set +a
STAMP=$(date +%Y%m%d-%H%M)
TMP=$(mktemp -d)
mkdir -p backups

echo "→ база данных"
docker compose exec -T db pg_dump -U "${POSTGRES_USER:-antoha}" -d "${POSTGRES_DB:-antoha}" -Fc > "$TMP/db.dump"

echo "→ загруженные файлы"
docker compose run --rm --no-deps -T --entrypoint sh app -c 'tar czf - -C /app/media .' > "$TMP/media.tar.gz"

cp .env "$TMP/env"
echo "$STAMP" > "$TMP/created_at"

OUT="backups/antoha-$STAMP.tar.gz"
tar czf "$OUT" -C "$TMP" .
rm -rf "$TMP"
chmod 600 "$OUT"
echo "✓ готово: $OUT ($(du -h "$OUT" | cut -f1)). В архиве пароли из .env — храните его в надёжном месте."

if [[ "$KEEP" -gt 0 ]]; then
  ls -1t backups/antoha-*.tar.gz | tail -n +$((KEEP + 1)) | xargs -r rm -f
fi
