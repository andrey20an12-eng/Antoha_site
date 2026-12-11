#!/usr/bin/env bash
# Обновление сайта после изменений в коде: git pull + пересборка без простоя базы
set -euo pipefail
cd "$(dirname "$0")/.."
[[ -d .git ]] && git pull --ff-only
docker compose build app
docker compose up -d
docker image prune -f >/dev/null
echo "✓ обновлено"
