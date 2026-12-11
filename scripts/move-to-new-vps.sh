#!/usr/bin/env bash
# Переезд на другой VPS одной командой (запускать на СТАРОМ сервере):
#   ./scripts/move-to-new-vps.sh root@1.2.3.4 [/opt/antoha-site]
# Что делает: свежий бэкап → копирует проект и бэкап → на новом сервере ставит Docker (если нет) → восстанавливает.
# После — переключите DNS домена на новый IP; сертификат HTTPS выпустится сам.
set -euo pipefail
cd "$(dirname "$0")/.."
TARGET="${1:?Укажите сервер: user@host}"
DIR="${2:-/opt/antoha-site}"

./scripts/backup.sh
LATEST=$(ls -1t backups/antoha-*.tar.gz | head -1)

echo "→ копирую проект на $TARGET:$DIR"
ssh "$TARGET" "mkdir -p '$DIR/backups'"
rsync -az --delete \
  --exclude node_modules --exclude .next --exclude backups --exclude .env --exclude media --exclude .git \
  ./ "$TARGET:$DIR/"
scp "$LATEST" "$TARGET:$DIR/backups/"

echo "→ разворачиваю на новом сервере"
ssh "$TARGET" bash -s <<REMOTE
set -e
if ! command -v docker >/dev/null; then
  curl -fsSL https://get.docker.com | sh
fi
cd '$DIR'
chmod +x scripts/*.sh
./scripts/restore.sh 'backups/$(basename "$LATEST")'
REMOTE

echo "✓ сайт поднят на $TARGET. Осталось сменить A-запись домена на IP нового сервера."
