#!/usr/bin/env bash
# Обновление сайта после изменений в коде: git pull + пересборка без простоя базы
set -euo pipefail
cd "$(dirname "$0")/.."
[[ -d .git ]] && git pull --ff-only
docker compose build app
docker compose up -d
# Чистим только старые образы этого сайта — образы других проектов на машине не трогаем
docker image prune -f --filter "label=project=antoha-site" >/dev/null
echo "✓ обновлено"
