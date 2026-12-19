#!/usr/bin/env bash
# Сайт на своём компьютере — без Docker, не трогая другие проекты.
#
#   ./scripts/local.sh setup    первый запуск: проверки, своя база, настройки, сборка, наполнение
#   ./scripts/local.sh start    запустить сайт в фоне
#   ./scripts/local.sh stop     остановить
#   ./scripts/local.sh status   работает ли и по какому адресу
#   ./scripts/local.sh logs     журнал сервера (Ctrl+C — выйти)
#   ./scripts/local.sh seed     заново залить стартовые тексты
#   ./scripts/local.sh update   после git pull: зависимости, миграции, сборка, перезапуск
#   ./scripts/local.sh reset    удалить базу и файлы ЭТОГО сайта (спросит подтверждение)
#
# Изоляция:
#   • своя база и свой пользователь PostgreSQL (antoha_local): чужие базы не читаются и не меняются;
#   • свой порт только на 127.0.0.1 (по умолчанию 3010, если занят — берётся следующий свободный);
#   • всё остальное — внутри папки проекта: настройки .env.local, загрузки и журнал в .local/;
#   • ничего не ставится глобально: pnpm берётся через corepack из Node.js, системные настройки не меняются.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

ENV_FILE="$ROOT/.env.local"
STATE="$ROOT/.local"
PID_FILE="$STATE/server.pid"
LOG_FILE="$STATE/server.log"
DEFAULT_PORT=3010

say() { printf '\033[1m%s\033[0m\n' "$*"; }
ok() { printf '  \033[32m✓\033[0m %s\n' "$*"; }
warn() { printf '  \033[33m!\033[0m %s\n' "$*"; }
die() {
  printf '\n\033[31m✗ %s\033[0m\n' "$*" >&2
  exit 1
}

# ───────── Проверки окружения ─────────

# Требования проекта: ^22.23.5 || ^24.22.3 || >=26.13.1 (package.json → engines)
node_ok() {
  command -v node >/dev/null && node -e '
    const [a,b,c]=process.versions.node.split(".").map(Number);
    const ge=(x,y,z)=>a>x||(a===x&&(b>y||(b===y&&c>=z)));
    const ok=(a===22&&ge(22,23,5))||(a===24&&ge(24,22,3))||ge(26,13,1);
    process.exit(ok?0:1)'
}

need_node() {
  # Системный Node старый, но есть nvm с версией из .nvmrc — берём её только для этого скрипта.
  # Системный Node и другие проекты не меняются.
  if ! node_ok; then
    local nvm_sh="${NVM_DIR:-$HOME/.nvm}/nvm.sh"
    if [ -s "$nvm_sh" ]; then
      # nvm несовместим с set -eu — отключаем на время
      set +eu
      # shellcheck disable=SC1090
      . "$nvm_sh" --no-use
      nvm use --silent >/dev/null 2>&1
      set -eu
    fi
  fi
  command -v node >/dev/null || die "Нет Node.js. Поставьте версию 24 LTS: https://nodejs.org (или через nvm: nvm install 24)."
  node_ok ||
    die "Node.js $(node -v) не подходит: нужен 24.22.3+ (или 22.23.5+) — в них исправления безопасности.
  Не задевая другие проекты (через nvm, только для этой папки):
    nvm install && nvm alias default system    # 24 из .nvmrc; новые терминалы — на прежнем Node
  Дальше скрипт сам берёт Node 24 из nvm, nvm use не нужен.
  Нет nvm: https://github.com/nvm-sh/nvm#installing-and-updating
  Или обновите Node.js 22 до свежего патча 22.x — он совместим с прежними версиями 22."
  ok "Node.js $(node -v)"
  if command -v pnpm >/dev/null; then
    PNPM=(pnpm)
  elif command -v corepack >/dev/null; then
    PNPM=(corepack pnpm) # без глобальной установки
  else
    die "Нет pnpm и corepack. Выполните: npm i -g corepack (или поставьте pnpm 10)."
  fi
  ok "pnpm $("${PNPM[@]}" --version)"
}

# Команда psql с правами на создание пользователя и базы.
# Linux: через системного пользователя postgres; macOS (Homebrew): текущий пользователь.
admin_psql() {
  if psql -d postgres -Atqc 'select 1' >/dev/null 2>&1; then
    psql -d postgres -v ON_ERROR_STOP=1 "$@"
  elif command -v sudo >/dev/null && sudo -n true 2>/dev/null; then
    sudo -u postgres psql -d postgres -v ON_ERROR_STOP=1 "$@"
  elif command -v sudo >/dev/null; then
    say "  Нужен пароль от sudo — только чтобы создать пользователя и базу сайта в PostgreSQL:"
    sudo -u postgres psql -d postgres -v ON_ERROR_STOP=1 "$@"
  elif [ "$(id -u)" = 0 ]; then
    su postgres -c "psql -d postgres -v ON_ERROR_STOP=1 $(printf '%q ' "$@")"
  else
    die "Нет прав на создание базы. Создайте вручную пользователя и базу antoha_local (см. README → «На своём компьютере»)."
  fi
}

need_postgres() {
  command -v psql >/dev/null || die "Нет PostgreSQL.
  Ubuntu/Debian: sudo apt install postgresql
  macOS:         brew install postgresql@16 && brew services start postgresql@16
  Подойдёт версия 14 и новее, лучше 16."
  local host="${PGHOST:-127.0.0.1}"
  if command -v pg_isready >/dev/null && ! pg_isready -q -h "$host" -p "${DB_PORT:-5432}"; then
    die "PostgreSQL установлен, но не запущен на $host:${DB_PORT:-5432}.
  Ubuntu: sudo systemctl start postgresql    macOS: brew services start postgresql@16"
  fi
  ok "PostgreSQL $(psql -V | awk '{print $3}')"
}

port_free() {
  node -e '
    const s=require("net").createServer();
    s.once("error",()=>process.exit(1));
    s.once("listening",()=>s.close(()=>process.exit(0)));
    s.listen(Number(process.argv[1]),"127.0.0.1")' "$1"
}

free_port() {
  local p="${1:-$DEFAULT_PORT}"
  for _ in $(seq 1 50); do
    port_free "$p" && {
      echo "$p"
      return
    }
    p=$((p + 1))
  done
  die "Не нашёл свободный порт рядом с $1"
}

rand() { node -e 'process.stdout.write(require("crypto").randomBytes(Number(process.argv[1])).toString("hex"))' "$1"; }

load_env() {
  [ -f "$ENV_FILE" ] || die "Сначала выполните: ./scripts/local.sh setup"
  set -a
  # shellcheck disable=SC1090
  . "$ENV_FILE"
  set +a
  # NODE_ENV здесь не ставим: с production pnpm пропустил бы пакеты, нужные для сборки
  export NEXT_TELEMETRY_DISABLED=1
}

# ───────── Сервер ─────────

running() { [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; }

build() {
  say "Сборка сайта (2–4 минуты)…"
  "${PNPM[@]}" build
  # Сервер из сборки standalone: статика и public рядом с ним
  rm -rf .next/standalone/.next/static .next/standalone/public
  cp -R .next/static .next/standalone/.next/static
  [ -d public ] && cp -R public .next/standalone/public
  # Кэш страниц прошлой сборки, иначе сервер отдаст старый HTML
  rm -rf .next/standalone/.next/server/route-cache
  ok "собрано"
}

start() {
  load_env
  if running; then
    ok "уже работает: $SITE_URL"
    return
  fi
  [ -f .next/standalone/server.js ] || die "Нет сборки. Выполните: ./scripts/local.sh setup"
  # Без базы сервер стартует и сразу падает — проверяем заранее (например, после перезагрузки компьютера)
  need_postgres
  port_free "$LOCAL_PORT" || die "Порт $LOCAL_PORT занят другой программой. Поменяйте LOCAL_PORT и SITE_URL в .env.local."
  mkdir -p "$STATE"
  # Только 127.0.0.1: с других устройств в сети сайт не виден. Сервер уходит в фон и живёт после закрытия терминала
  (
    cd .next/standalone || exit 1
    NODE_ENV=production PORT="$LOCAL_PORT" HOSTNAME=127.0.0.1 exec nohup node server.js </dev/null >>"$LOG_FILE" 2>&1
  ) &
  echo $! >"$PID_FILE"
  for _ in $(seq 1 60); do
    # Готов, когда отвечает запрос к базе: robots.txt отдаётся и без неё, и сервер мог упасть следом
    if node -e 'fetch(process.argv[1]).then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))' "$SITE_URL/api/pages?limit=1&depth=0"; then
      # Первый запрос применяет миграции, затем пересобираем страницы с данными из базы
      node -e 'fetch(process.argv[1],{method:"POST"}).catch(()=>{})' "$SITE_URL/revalidate?secret=$REVALIDATE_SECRET"
      ok "сайт: $SITE_URL   админка: $SITE_URL/admin"
      return
    fi
    if ! running; then
      rm -f "$PID_FILE"
      die "Сервер не запустился. Последние строки журнала $LOG_FILE:
$(tail -n 15 "$LOG_FILE")"
    fi
    sleep 1
  done
  # Не оставляем в фоне сервер, который не видит базу: иначе следующий start скажет «уже работает»
  stop >/dev/null
  die "Сайт не отвечает за 60 секунд (часто — база: пароль в .env.local или PostgreSQL). Сервер остановлен. Последние строки журнала $LOG_FILE:
$(tail -n 15 "$LOG_FILE")"
}

stop() {
  if running; then
    kill "$(cat "$PID_FILE")" 2>/dev/null || true
    for _ in $(seq 1 20); do
      running || break
      sleep 0.5
    done
    ok "остановлен"
  else
    ok "не был запущен"
  fi
  rm -f "$PID_FILE"
}

# ───────── Команды ─────────

cmd_setup() {
  say "Проверяю компьютер"
  need_node
  need_postgres

  if [ -f "$ENV_FILE" ]; then
    ok "настройки уже есть: .env.local"
    load_env
  else
    say "Создаю настройки .env.local (секреты — случайные, файл не попадает в git)"
    local port
    port="$(free_port "$DEFAULT_PORT")"
    [ "$port" = "$DEFAULT_PORT" ] || warn "порт $DEFAULT_PORT занят — беру $port"
    local pass
    pass="$(rand 16)"
    cat >"$ENV_FILE" <<EOF
# Локальный запуск без Docker (scripts/local.sh). Файл в .gitignore — не коммитить.
LOCAL_PORT=$port
SITE_URL=http://127.0.0.1:$port
DB_NAME=antoha_local
DB_USER=antoha_local
DB_PASSWORD=$pass
DB_PORT=5432
DATABASE_URL=postgres://antoha_local:$pass@127.0.0.1:5432/antoha_local
PAYLOAD_SECRET=$(rand 32)
REVALIDATE_SECRET=$(rand 16)
MEDIA_DIR=$STATE/media
EOF
    chmod 600 "$ENV_FILE"
    ok ".env.local, порт $port"
    load_env
  fi

  say "Своя база в PostgreSQL: пользователь и база $DB_NAME"
  admin_psql -q <<SQL
DO \$\$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = '$DB_USER') THEN
    CREATE ROLE $DB_USER LOGIN PASSWORD '$DB_PASSWORD';
  ELSE
    ALTER ROLE $DB_USER LOGIN PASSWORD '$DB_PASSWORD';
  END IF;
END
\$\$;
SELECT 'CREATE DATABASE $DB_NAME OWNER $DB_USER' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = '$DB_NAME')\gexec
SQL
  ok "база готова (другие базы не тронуты)"
  mkdir -p "$STATE/media"
  say "Зависимости проекта (в папку node_modules, глобально ничего не ставится)"
  "${PNPM[@]}" install --frozen-lockfile
  say "Миграции базы"
  "${PNPM[@]}" migrate
  say "Стартовое наполнение"
  "${PNPM[@]}" seed:v4
  build
  start
  echo
  say "Готово. Откройте $SITE_URL/admin — при первом входе создайте администратора."
  echo "  Остановить: ./scripts/local.sh stop    Запустить снова: ./scripts/local.sh start"
}

cmd_update() {
  need_node
  load_env
  "${PNPM[@]}" install --frozen-lockfile
  "${PNPM[@]}" migrate
  stop
  build
  start
}

cmd_seed() {
  need_node
  load_env
  "${PNPM[@]}" seed:v4
  running && node -e 'fetch(process.argv[1],{method:"POST"}).catch(()=>{})' "$SITE_URL/revalidate?secret=$REVALIDATE_SECRET"
  ok "наполнение обновлено"
}

cmd_status() {
  load_env
  if running; then ok "работает: $SITE_URL (PID $(cat "$PID_FILE"))"; else warn "остановлен. Запуск: ./scripts/local.sh start"; fi
}

cmd_logs() {
  [ -f "$LOG_FILE" ] || die "Журнала пока нет"
  tail -n 100 -f "$LOG_FILE"
}

cmd_reset() {
  load_env
  say "Будут удалены: база $DB_NAME, пользователь $DB_USER, загрузки и журнал в .local/, файл .env.local."
  echo "Другие базы и проекты не затрагиваются. Код проекта остаётся."
  read -r -p "Напишите «удалить», чтобы продолжить: " answer
  [ "$answer" = "удалить" ] || die "Отменено"
  stop
  admin_psql -q -c "DROP DATABASE IF EXISTS $DB_NAME WITH (FORCE);" -c "DROP ROLE IF EXISTS $DB_USER;"
  rm -rf "$STATE" "$ENV_FILE"
  ok "удалено. Начать заново: ./scripts/local.sh setup"
}

case "${1:-}" in
  setup) cmd_setup ;;
  start) need_node && start ;;
  stop) stop ;;
  status) cmd_status ;;
  logs) cmd_logs ;;
  seed) cmd_seed ;;
  update) cmd_update ;;
  reset) cmd_reset ;;
  *) sed -n '2,12p' "$0" | sed 's/^# \{0,1\}//' ;;
esac
