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
#   ./scripts/local.sh public 176.222.54.202   открыть сайт снаружи: https://176.222.54.202:3010
#        … --system-caddy                       HTTPS через уже работающий системный Caddy (его сертификат на этот IP)
#   ./scripts/local.sh public antonvedet.ru     постоянный адрес: https://antonvedet.ru (порты 80/443, Let's Encrypt)
#        … --www                                ещё и www.antonvedet.ru → перенаправление на основной адрес
#        … --index                              разрешить поисковикам (по умолчанию закрыто: X-Robots-Tag noindex)
#   ./scripts/local.sh private                  вернуть только http://127.0.0.1:3010
#
#   ./scripts/local.sh backup [--keep 14]       архив: база + загрузки + секрет → .local/backups/
#   ./scripts/local.sh restore АРХИВ            восстановить сайт из архива (заменит базу и загрузки)
#   ./scripts/local.sh setup --from АРХИВ       первый запуск на новом сервере сразу с данными из архива
#   ./scripts/local.sh autostart on|off         запуск после перезагрузки и перезапуск при сбое (systemd)
#   ./scripts/local.sh autobackup on|off        ежедневный бэкап в 04:30, хранить 14 последних (cron)
#
# Изоляция:
#   • своя база и свой пользователь PostgreSQL (antoha_local): чужие базы не читаются и не меняются;
#   • свой порт только на 127.0.0.1 (по умолчанию 3010, если занят — берётся следующий свободный);
#   • режим public: тот же порт 3010 снаружи, HTTPS даёт Caddy (свой файл в .local/bin, от вашего
#     пользователя, без sudo, без портов 80/443 и 2019, без системных служб); сайт закрыт от поисковиков;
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

# HTTPS для режима public. Версия закреплена, архив сверяется по SHA-512 (из caddy_2.11.9_checksums.txt)
CADDY_VERSION=2.11.9
CADDY_SHA512_amd64=0e85544340290a16ce4bfb76fe7d65e9de1bf3a6e67f5ccfff30b30d27ea4c73e078077b7bf3e58ae60b6b12e44327705287059c775bca5782e8ee85ea7edd75
CADDY_SHA512_arm64=9e5e76d7888542924de2c25353ae87c5f77e2a22c5b1198633cae13688922282e05383d142599205c88d8d80eee5e967d291214d7abce4835329a191b20dd6e0
CADDY_BIN="$STATE/bin/caddy"
CADDY_PID="$STATE/caddy.pid"
CADDY_LOG="$STATE/caddy.log"
CADDYFILE="$STATE/Caddyfile"
BACKUP_DIR="$STATE/backups"

# Автозапуск: службы systemd вашего пользователя (systemctl --user), без root-служб
UNIT_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/systemd/user"
UNIT_SITE=antoha-site.service
UNIT_CADDY=antoha-caddy.service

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

# port_free ПОРТ [АДРЕС] — свободен ли порт (по умолчанию на 127.0.0.1; 0.0.0.0 — на всех адресах)
port_free() {
  node -e '
    const s=require("net").createServer();
    s.once("error",()=>process.exit(1));
    s.once("listening",()=>s.close(()=>process.exit(0)));
    s.listen(Number(process.argv[1]),process.argv[2])' "$1" "${2:-127.0.0.1}"
}

# Записать КЛЮЧ=ЗНАЧЕНИЕ в .env.local (заменить строку или добавить); unset_env — убрать
set_env() {
  if grep -q "^$1=" "$ENV_FILE"; then
    sed -i.bak "s#^$1=.*#$1=$2#" "$ENV_FILE" && rm -f "$ENV_FILE.bak"
  else
    printf '%s=%s\n' "$1" "$2" >>"$ENV_FILE"
  fi
}
unset_env() { sed -i.bak "/^$1=/d" "$ENV_FILE" && rm -f "$ENV_FILE.bak"; }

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

# Новый .env.local. create_env [PAYLOAD_SECRET] — при переезде секрет берётся из архива:
# им зашифрованы ключи в «Настройки → Подключения» и подписаны входы в админку
create_env() {
  local port pass secret="${1:-}"
  say "Создаю настройки .env.local (файл не попадает в git)"
  port="$(free_port "$DEFAULT_PORT")"
  [ "$port" = "$DEFAULT_PORT" ] || warn "порт $DEFAULT_PORT занят — беру $port"
  pass="$(rand 16)"
  [ -n "$secret" ] || secret="$(rand 32)"
  cat >"$ENV_FILE" <<EOF
# Локальный запуск без Docker (scripts/local.sh). Файл в .gitignore — не коммитить.
LOCAL_PORT=$port
SITE_URL=http://127.0.0.1:$port
DB_NAME=antoha_local
DB_USER=antoha_local
DB_PASSWORD=$pass
DB_PORT=5432
DATABASE_URL=postgres://antoha_local:$pass@127.0.0.1:5432/antoha_local
PAYLOAD_SECRET=$secret
REVALIDATE_SECRET=$(rand 16)
MEDIA_DIR=$STATE/media
EOF
  chmod 600 "$ENV_FILE"
  ok ".env.local, порт $port"
}

# Свой пользователь и своя база в PostgreSQL (другие базы не трогаем)
ensure_db() {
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
}

# Адрес — IP или домен? (домен приводится к виду для DNS: лешко.рф → xn--…)
is_ip() { [[ "$1" =~ ^([0-9]{1,3}\.){3}[0-9]{1,3}$ ]]; }
to_ascii_host() { node -e 'process.stdout.write(require("url").domainToASCII(process.argv[1].toLowerCase().replace(/\.$/,"")))' "$1"; }
is_domain() { [[ "$1" =~ ^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+(xn--[a-z0-9-]+|[a-z]{2,})$ ]]; }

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

# Процессы ЭТОГО сайта: по PID-файлу, а если он потерян — по папке, из которой процесс запущен
# (сервер работает из .next/standalone, Caddy — из .local). Чужие node и caddy не трогаем.
own_pids() { # own_pids ПАПКА 'ИМЕНА' — имена процессов через | (Next переименовывает node в «next-server (v…)»)
  local dir pid comm
  dir="$(cd "$1" 2>/dev/null && pwd -P)" || return 0
  if [ -d /proc/self ]; then
    for pid in $(pgrep -u "$(id -u)" . 2>/dev/null); do
      comm="$(cat "/proc/$pid/comm" 2>/dev/null)" || continue
      [[ "$comm" =~ ^($2) ]] || continue
      [ "$(readlink "/proc/$pid/cwd" 2>/dev/null)" = "$dir" ] && echo "$pid"
    done
  elif command -v lsof >/dev/null; then
    for pid in $(pgrep -u "$(id -u)" -f "$2" 2>/dev/null); do
      lsof -a -p "$pid" -d cwd -Fn 2>/dev/null | grep -qx "n$dir" && echo "$pid"
    done
  fi
  return 0
}

server_pid() {
  if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
    cat "$PID_FILE"
  else
    own_pids "$ROOT/.next/standalone" 'node|next-server' | head -n 1
  fi
}
running() { [ -n "$(server_pid)" ]; }

caddy_pid() {
  if [ -f "$CADDY_PID" ] && kill -0 "$(cat "$CADDY_PID")" 2>/dev/null; then
    cat "$CADDY_PID"
  else
    own_pids "$STATE" 'caddy' | head -n 1
  fi
}

# Ждать ответа адреса; сертификат в режиме public свой, поэтому для проверки его не сверяем
wait_url() { # wait_url URL СЕКУНД ПРОВЕРКА_ЖИВ
  for _ in $(seq 1 "$2"); do
    NODE_TLS_REJECT_UNAUTHORIZED=0 node -e 'fetch(process.argv[1]).then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))' "$1" 2>/dev/null && return 0
    "$3" || return 2
    sleep 1
  done
  return 1
}
caddy_alive() { [ -n "$(caddy_pid)" ]; }

# ───────── Автозапуск (systemd --user) ─────────

sysd() { systemctl --user "$@"; }
autostart_on() { [ -f "$UNIT_DIR/$UNIT_SITE" ]; }
site_unit_alive() { sysd is-active --quiet "$UNIT_SITE"; }
caddy_unit_alive() { sysd is-active --quiet "$UNIT_CADDY"; }
needs_own_caddy() { [ -n "${PUBLIC_HOST:-}" ] && [ "${PUBLIC_TLS:-self}" != system ]; }

# Файлы служб. Пути к Node и Caddy — абсолютные, поэтому после смены Node (nvm) их переписывает update
write_units() {
  [[ "$ROOT" != *" "* ]] || die "В пути к папке проекта есть пробел ($ROOT) — systemd так не умеет. Перенесите папку."
  mkdir -p "$UNIT_DIR"
  cat >"$UNIT_DIR/$UNIT_SITE" <<EOF
# Создано scripts/local.sh autostart — не править вручную
[Unit]
Description=Сайт Антона Лешко: сервер Next.js ($ROOT)
After=network-online.target
StartLimitIntervalSec=0

[Service]
Type=simple
WorkingDirectory=$ROOT/.next/standalone
EnvironmentFile=$ENV_FILE
Environment=NODE_ENV=production HOSTNAME=127.0.0.1 NEXT_TELEMETRY_DISABLED=1
# После перезагрузки PostgreSQL может подняться позже сайта — тогда systemd просто повторит запуск через 5 секунд
ExecStart=/usr/bin/env PORT=\${LOCAL_PORT} $(command -v node) server.js
Restart=always
RestartSec=5
StandardOutput=append:$LOG_FILE
StandardError=append:$LOG_FILE

[Install]
WantedBy=default.target
EOF
  if needs_own_caddy; then
    cat >"$UNIT_DIR/$UNIT_CADDY" <<EOF
# Создано scripts/local.sh autostart — не править вручную
[Unit]
Description=Сайт Антона Лешко: HTTPS (Caddy из $STATE/bin)
After=network-online.target $UNIT_SITE
StartLimitIntervalSec=0

[Service]
Type=simple
WorkingDirectory=$STATE
Environment=XDG_DATA_HOME=$STATE/caddy XDG_CONFIG_HOME=$STATE/caddy HOME=$STATE/caddy
ExecStart=$CADDY_BIN run --config $CADDYFILE --adapter caddyfile
Restart=always
RestartSec=5
StandardOutput=append:$CADDY_LOG
StandardError=append:$CADDY_LOG

[Install]
WantedBy=default.target
EOF
  else
    sysd disable --now "$UNIT_CADDY" >/dev/null 2>&1 || true
    rm -f "$UNIT_DIR/$UNIT_CADDY"
  fi
  sysd daemon-reload
  sysd enable "$UNIT_SITE" >/dev/null 2>&1
  if needs_own_caddy; then sysd enable "$UNIT_CADDY" >/dev/null 2>&1; fi
}

# Режим поменялся (public/private/update) — обновить службы, если автозапуск включён
refresh_units() { if autostart_on; then write_units; fi; }

# Порты ниже 1024 (80/443): право только для файла .local/bin/caddy, сам Caddy работает от вашего пользователя
need_bind_cap() {
  [ "${PUBLIC_PORT:-0}" -lt 1024 ] || return 0
  if command -v getcap >/dev/null && getcap "$CADDY_BIN" 2>/dev/null | grep -q cap_net_bind_service; then return 0; fi
  [ "$(id -u)" = 0 ] && return 0
  command -v setcap >/dev/null || die "Нет setcap. Ubuntu: sudo apt install libcap2-bin"
  say "  Caddy нужно право слушать порты 80 и 443 — одна команда sudo, только для файла $CADDY_BIN:"
  sudo setcap 'cap_net_bind_service=+ep' "$CADDY_BIN" || die "Не удалось дать Caddy право на порты 80/443"
  ok "Caddy может слушать 80/443"
}

# Потолок памяти Node (куча V8) по умолчанию считается от ОЗУ без подкачки: на сервере с 1 ГБ это ~0,5 ГБ,
# а проверке TypeScript при сборке нужно больше — она падала «JavaScript heap out of memory».
# На маленьких машинах поднимаем потолок до 2 ГБ (остальное возьмётся из подкачки) и проверяем, что подкачка есть.
build_node_options() {
  local opts="--no-deprecation" mem=0 swap=0
  if [ -r /proc/meminfo ]; then
    mem="$(awk '/^MemTotal:/ {print int($2/1024)}' /proc/meminfo)"
    swap="$(awk '/^SwapTotal:/ {print int($2/1024)}' /proc/meminfo)"
  fi
  if [ "${mem:-0}" -gt 0 ] && [ "$mem" -lt 3000 ]; then
    [ $((mem + swap)) -ge 2500 ] || die "Для сборки нужно около 2,5 ГБ памяти, а здесь ОЗУ $mem МБ + подкачка $swap МБ.
  Добавьте подкачку 2 ГБ (один раз, под root или через sudo):
    fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
    grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
  и повторите команду."
    opts="$opts --max-old-space-size=2048"
    warn "памяти мало (ОЗУ $mem МБ + подкачка $swap МБ) — сборка пойдёт с подкачкой и займёт 10–20 минут" >&2
  fi
  printf '%s' "$opts"
}

build() {
  say "Сборка сайта (2–4 минуты)…"
  local opts
  opts="$(build_node_options)"
  # То же, что pnpm build, но со своим NODE_OPTIONS (скрипт build в package.json его перезаписывает)
  NODE_OPTIONS="$opts" "${PNPM[@]}" exec next build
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
  [ -f .next/standalone/server.js ] || die "Нет сборки. Выполните: ./scripts/local.sh setup"
  local node_url="http://127.0.0.1:$LOCAL_PORT"
  if running; then
    ok "сайт уже работает (PID $(server_pid))"
  else
    # Без базы сервер стартует и сразу падает — проверяем заранее (например, после перезагрузки компьютера)
    need_postgres
    port_free "$LOCAL_PORT" || die "Порт $LOCAL_PORT занят другой программой. Поменяйте LOCAL_PORT и SITE_URL в .env.local."
    mkdir -p "$STATE"
    # Только 127.0.0.1: напрямую с других устройств сервер не виден (снаружи — только через Caddy в режиме public).
    local alive=running
    if autostart_on; then
      # Автозапуск включён: сервером управляет systemd (перезапустит при сбое и после перезагрузки)
      sysd start "$UNIT_SITE" || die "systemd не запустил $UNIT_SITE: systemctl --user status $UNIT_SITE"
      alive=site_unit_alive
    else
      # Сервер уходит в фон и живёт после закрытия терминала
      (
        cd .next/standalone || exit 1
        NODE_ENV=production PORT="$LOCAL_PORT" HOSTNAME=127.0.0.1 exec nohup node server.js </dev/null >>"$LOG_FILE" 2>&1
      ) &
      echo $! >"$PID_FILE"
    fi
    # Готов, когда отвечает запрос к базе: robots.txt отдаётся и без неё, и сервер мог упасть следом
    local rc=0
    wait_url "$node_url/api/pages?limit=1&depth=0" 60 "$alive" || rc=$?
    if [ "$rc" = 2 ]; then
      rm -f "$PID_FILE"
      die "Сервер не запустился. Последние строки журнала $LOG_FILE:
$(tail -n 15 "$LOG_FILE")"
    elif [ "$rc" != 0 ]; then
      # Не оставляем в фоне сервер, который не видит базу: иначе следующий start скажет «уже работает»
      stop >/dev/null
      die "Сайт не отвечает за 60 секунд (часто — база: пароль в .env.local или PostgreSQL). Сервер остановлен. Последние строки журнала $LOG_FILE:
$(tail -n 15 "$LOG_FILE")"
    fi
    # Первый запрос применил миграции, теперь пересобираем страницы с данными из базы
    node -e 'fetch(process.argv[1],{method:"POST"}).catch(()=>{})' "$node_url/revalidate?secret=$REVALIDATE_SECRET"
  fi
  if needs_own_caddy; then start_caddy; fi
  ok "сайт: $SITE_URL   админка: $SITE_URL/admin"
}

stop() {
  local pid any=""
  if autostart_on; then
    sysd is-active --quiet "$UNIT_SITE" "$UNIT_CADDY" 2>/dev/null && any=1
    sysd stop "$UNIT_CADDY" "$UNIT_SITE" 2>/dev/null || true
  fi
  # …и всё, что запущено вручную, без systemd
  for pid in $(caddy_pid) $(server_pid); do
    any=1
    kill "$pid" 2>/dev/null || true
    for _ in $(seq 1 20); do
      kill -0 "$pid" 2>/dev/null || break
      sleep 0.5
    done
  done
  rm -f "$PID_FILE" "$CADDY_PID"
  if [ -n "$any" ]; then ok "остановлен"; else ok "не был запущен"; fi
}

# ───────── Режим public: HTTPS снаружи через Caddy ─────────

ensure_caddy() {
  if [ -x "$CADDY_BIN" ] && "$CADDY_BIN" version 2>/dev/null | grep -q "^v$CADDY_VERSION "; then
    ok "Caddy $CADDY_VERSION"
    return
  fi
  local arch sum sum_var url tmp
  case "$(uname -m)" in
    x86_64 | amd64) arch=amd64 ;;
    aarch64 | arm64) arch=arm64 ;;
    *) die "Нет готового Caddy для $(uname -m)" ;;
  esac
  [ "$(uname -s)" = Linux ] || die "Режим public подготовлен для Linux"
  sum_var="CADDY_SHA512_$arch"
  sum="${!sum_var}"
  url="https://github.com/caddyserver/caddy/releases/download/v$CADDY_VERSION/caddy_${CADDY_VERSION}_linux_$arch.tar.gz"
  say "Скачиваю Caddy $CADDY_VERSION в .local/bin (только для этого сайта)"
  tmp="$(mktemp -d)"
  curl -fsSL "$url" -o "$tmp/caddy.tgz" || die "Не скачался $url"
  echo "$sum  $tmp/caddy.tgz" | sha512sum -c --quiet - || die "Контрольная сумма Caddy не совпала — файл не используем"
  mkdir -p "$STATE/bin"
  tar -xzf "$tmp/caddy.tgz" -C "$tmp" caddy
  install -m 0755 "$tmp/caddy" "$CADDY_BIN"
  rm -rf "$tmp"
  ok "Caddy $CADDY_VERSION (подпись архива сверена)"
}

# Адрес сайта в Caddyfile и как получить сертификат:
#   домен, порт 443  → Let's Encrypt на домен (проверка на 80 или 443);
#   IP, порт 443     → Let's Encrypt на IP (короткий сертификат, profile shortlived);
#   IP, другой порт  → свой сертификат (Let's Encrypt проверяет только 80/443) — браузер предупредит.
site_address() {
  if [ "$PUBLIC_PORT" = 443 ]; then echo "$PUBLIC_HOST"; else echo "https://$PUBLIC_HOST:$PUBLIC_PORT"; fi
}
site_tls() {
  if [ "$PUBLIC_PORT" != 443 ]; then
    printf '\ttls internal\n'
  elif is_ip "$PUBLIC_HOST"; then
    printf '\ttls {\n\t\tissuer acme {\n\t\t\tprofile shortlived\n\t\t}\n\t}\n'
  fi
}
robots_header() {
  # Пока сайт не запущен официально — закрыт от поисковиков (настройка «Разрешить индексировать» в базе не меняется)
  if [ "${PUBLIC_INDEX:-}" = 1 ]; then echo "		# Поисковикам разрешено (public … --index)"; else echo '		X-Robots-Tag "noindex, nofollow"'; fi
}
www_block() {
  [ "${PUBLIC_WWW:-}" = 1 ] && is_domain "$PUBLIC_HOST" || return 0
  printf '\nwww.%s {\n\tredir https://%s{uri} permanent\n}\n' "$PUBLIC_HOST" "$PUBLIC_HOST"
}

write_caddyfile() {
  local redirects=""
  # Перенаправление http → https и проверки Let's Encrypt на порту 80 — только если порт 80 наш
  [ "${PUBLIC_HTTP:-}" = 1 ] || redirects="	# Порт 80 не слушаем: перенаправлений http → https нет
	auto_https disable_redirects"
  # Заход по IP идёт без имени сервера (SNI); за NAT у сервера другой адрес на сетевой карте —
  # подсказываем Caddy, какой сертификат отдавать таким соединениям
  if is_ip "$PUBLIC_HOST"; then redirects="$redirects
	default_sni $PUBLIC_HOST"; fi
  cat >"$CADDYFILE" <<EOF
# Создано scripts/local.sh public — не править вручную, перезапишется
{
	admin off
	persist_config off
$redirects
	# В систему корневой сертификат не ставим
	skip_install_trust
	servers {
		protocols h1 h2
	}
}

(site) {
	encode zstd gzip
	header {
$(robots_header)
		X-Content-Type-Options nosniff
		Referrer-Policy strict-origin-when-cross-origin
		-Server
		-X-Powered-By
	}
	@static path /_next/static/*
	header @static Cache-Control "public, max-age=31536000, immutable"
	request_body {
		max_size 60MB
	}
	reverse_proxy 127.0.0.1:$LOCAL_PORT {
		# Настоящий IP посетителя для антиспама формы
		header_up X-Real-IP {remote_host}
	}
}

$(site_address) {
$(site_tls)
	import site
}
$(www_block)
# С самого компьютера — всегда свой сертификат (для проверки скриптом)
https://127.0.0.1:$PUBLIC_PORT {
	tls internal
	import site
}
EOF
}

# Режим --system-caddy: HTTPS даёт уже работающий системный Caddy (порты 80/443 другого проекта).
# Если у него есть сертификат Let's Encrypt на этот IP, блок на порту $PUBLIC_PORT берёт ТОТ ЖЕ сертификат —
# новый не запрашивается, проверки на порту 80 и сайты другого проекта не меняются.
SYSTEM_BLOCK="$STATE/system-caddy-block.caddy"
write_system_block() {
  local addr="$PUBLIC_HOST:$PUBLIC_PORT" tls=""
  [ "$PUBLIC_PORT" = 443 ] && addr="$PUBLIC_HOST"
  # Для IP — тот же короткий сертификат, что у системного Caddy; для домена Caddy сам получит обычный
  if is_ip "$PUBLIC_HOST"; then tls="$(printf '\ttls {\n\t\tissuer acme {\n\t\t\tprofile shortlived\n\t\t}\n\t}')"; fi
  cat >"$SYSTEM_BLOCK" <<EOF

# ── Сайт Антона Лешко (antoha_site, scripts/local.sh public --system-caddy). Убрать — удалить этот блок ──
$addr {
$tls
	encode zstd gzip
	header {
$(robots_header)
		X-Content-Type-Options nosniff
		Referrer-Policy strict-origin-when-cross-origin
		-Server
		-X-Powered-By
	}
	@antoha_static path /_next/static/*
	header @antoha_static Cache-Control "public, max-age=31536000, immutable"
	request_body {
		max_size 60MB
	}
	reverse_proxy 127.0.0.1:$LOCAL_PORT {
		# Настоящий IP посетителя для антиспама формы
		header_up X-Real-IP {remote_host}
	}
}
$(www_block)
# ── конец блока antoha_site ──
EOF
}

start_caddy() {
  if caddy_alive; then
    ok "HTTPS уже работает (Caddy, PID $(caddy_pid))"
    return
  fi
  [ -x "$CADDY_BIN" ] || die "Нет Caddy. Выполните: ./scripts/local.sh public $PUBLIC_HOST"
  port_free "$PUBLIC_PORT" 0.0.0.0 || die "Порт $PUBLIC_PORT занят другой программой (проверить: sudo ss -tlnp | grep :$PUBLIC_PORT)."
  if [ "${PUBLIC_HTTP:-}" = 1 ] && ! port_free 80 0.0.0.0; then
    die "Порт 80 занят другой программой (sudo ss -tlnp | grep :80). Освободите его или повторите ./scripts/local.sh public $PUBLIC_HOST — скрипт обойдётся без порта 80."
  fi
  need_bind_cap
  write_caddyfile
  local alive=caddy_alive
  if autostart_on && [ -f "$UNIT_DIR/$UNIT_CADDY" ]; then
    sysd start "$UNIT_CADDY" || die "systemd не запустил $UNIT_CADDY: systemctl --user status $UNIT_CADDY"
    alive=caddy_unit_alive
  else
    (
      cd "$STATE" || exit 1
      XDG_DATA_HOME="$STATE/caddy" XDG_CONFIG_HOME="$STATE/caddy" HOME="$STATE/caddy" \
        exec nohup "$CADDY_BIN" run --config "$CADDYFILE" --adapter caddyfile </dev/null >>"$CADDY_LOG" 2>&1
    ) &
    echo $! >"$CADDY_PID"
  fi
  local rc=0
  wait_url "https://127.0.0.1:$PUBLIC_PORT/api/pages?limit=1&depth=0" 30 "$alive" || rc=$?
  if [ "$rc" != 0 ]; then
    if autostart_on; then sysd stop "$UNIT_CADDY" 2>/dev/null || true; fi
    kill "$(caddy_pid)" 2>/dev/null || true
    rm -f "$CADDY_PID"
    die "HTTPS (Caddy) не поднялся. Последние строки $CADDY_LOG:
$(tail -n 15 "$CADDY_LOG")"
  fi
  ok "HTTPS на порту $PUBLIC_PORT (Caddy, PID $(caddy_pid))"
}

# ───────── Команды ─────────

cmd_setup() {
  local from=""
  if [ "${1:-}" = --from ]; then
    from="${2:-}"
    [ -f "$from" ] || die "Нет архива «$from». Пример: ./scripts/local.sh setup --from ~/antoha-20261219-2100.tar.gz"
  fi
  say "Проверяю компьютер"
  need_node
  need_postgres

  if [ -n "$from" ]; then
    # Переезд: база, загрузки и PAYLOAD_SECRET из архива, стартовое наполнение не нужно
    restore_data "$from" 0
  else
    if [ -f "$ENV_FILE" ]; then
      ok "настройки уже есть: .env.local"
    else
      create_env
    fi
    load_env
    ensure_db
    mkdir -p "$STATE/media"
  fi
  say "Зависимости проекта (в папку node_modules, глобально ничего не ставится)"
  "${PNPM[@]}" install --frozen-lockfile
  say "Миграции базы"
  "${PNPM[@]}" migrate
  if [ -z "$from" ]; then
    say "Стартовое наполнение"
    "${PNPM[@]}" seed:v4
  fi
  build
  start
  echo
  if [ -n "$from" ]; then
    say "Готово: сайт с данными из архива. Вход в $SITE_URL/admin — прежние логины и пароли."
  else
    say "Готово. Откройте $SITE_URL/admin — при первом входе создайте администратора."
  fi
  echo "  Остановить: ./scripts/local.sh stop    Запустить снова: ./scripts/local.sh start"
}

cmd_update() {
  need_node
  load_env
  "${PNPM[@]}" install --frozen-lockfile
  "${PNPM[@]}" migrate
  stop
  build
  refresh_units
  start
}

# ───────── Бэкап и восстановление ─────────
# Архив: db.dump (pg_dump -Fc, без владельцев и прав — подходит для любой базы и версии PostgreSQL 14+),
# media.tar.gz (загрузки), secrets.env (PAYLOAD_SECRET и REVALIDATE_SECRET), info.txt.

cmd_backup() {
  local keep=0
  [ "${1:-}" = --keep ] && keep="${2:-14}"
  [[ "$keep" =~ ^[0-9]+$ ]] || die "--keep ЧИСЛО — сколько последних архивов хранить"
  load_env
  command -v pg_dump >/dev/null || die "Нет pg_dump (Ubuntu: sudo apt install postgresql-client)"
  umask 077
  mkdir -p "$BACKUP_DIR" "$MEDIA_DIR"
  local tmp out stamp files
  tmp="$(mktemp -d)"
  stamp="$(date +%Y%m%d-%H%M%S)"
  say "Бэкап сайта $stamp"
  pg_dump -Fc --no-owner --no-privileges -d "$DATABASE_URL" -f "$tmp/db.dump" ||
    { rm -rf "$tmp"; die "pg_dump не сработал (запущен ли PostgreSQL, верен ли пароль в .env.local?)"; }
  ok "база: $(du -h "$tmp/db.dump" | cut -f1)"
  tar -czf "$tmp/media.tar.gz" -C "$MEDIA_DIR" .
  files="$(find "$MEDIA_DIR" -type f | wc -l | tr -d ' ')"
  ok "загрузки: $files файлов, $(du -h "$tmp/media.tar.gz" | cut -f1)"
  printf 'PAYLOAD_SECRET=%s\nREVALIDATE_SECRET=%s\n' "$PAYLOAD_SECRET" "$REVALIDATE_SECRET" >"$tmp/secrets.env"
  {
    echo "created=$stamp"
    echo "host=$(hostname)"
    echo "site_url=$SITE_URL"
    echo "commit=$(git -C "$ROOT" rev-parse --short HEAD 2>/dev/null || echo '?')"
    echo "pg_dump=$(pg_dump --version | awk '{print $3}')"
    echo "media_files=$files"
  } >"$tmp/info.txt"
  out="$BACKUP_DIR/antoha-$stamp.tar.gz"
  tar -czf "$out" -C "$tmp" .
  rm -rf "$tmp"
  chmod 600 "$out"
  ok "архив: $out ($(du -h "$out" | cut -f1))"
  echo "  sha256: $(sha256sum "$out" | cut -d' ' -f1)"
  echo "  В архиве PAYLOAD_SECRET — им зашифрованы ключи «Подключений». Храните как пароль, в чат не присылайте."
  if [ "$keep" -gt 0 ]; then
    # shellcheck disable=SC2012
    ls -1t "$BACKUP_DIR"/antoha-*.tar.gz 2>/dev/null | tail -n +$((keep + 1)) | xargs -r rm -f
    ok "хранится последних: $keep"
  fi
}

# restore_data АРХИВ СПРАШИВАТЬ(1/0): настройки, база и загрузки из архива. Сборку и запуск делает вызывающий.
restore_data() {
  local archive tmp secret rev tables users errs
  archive="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
  tmp="$(mktemp -d)"
  say "Читаю архив $(basename "$archive")"
  tar -xzf "$archive" -C "$tmp" || { rm -rf "$tmp"; die "Архив не распаковался — файл повреждён или скопирован не до конца"; }
  [ -f "$tmp/db.dump" ] && [ -f "$tmp/media.tar.gz" ] || { rm -rf "$tmp"; die "В архиве нет db.dump и media.tar.gz — это не архив local.sh backup"; }
  # Архив Docker-версии (scripts/backup.sh) кладёт секреты в файл env — его тоже понимаем
  local sfile="$tmp/secrets.env"
  [ -f "$sfile" ] || sfile="$tmp/env"
  secret="$(grep -m1 '^PAYLOAD_SECRET=' "$sfile" 2>/dev/null | cut -d= -f2-)"
  rev="$(grep -m1 '^REVALIDATE_SECRET=' "$sfile" 2>/dev/null | cut -d= -f2-)"
  [ "${#secret}" -ge 32 ] || { rm -rf "$tmp"; die "В архиве нет PAYLOAD_SECRET — без него ключи «Подключений» и входы в админку не заработают"; }
  [ -f "$tmp/info.txt" ] && sed 's/^/  · /' "$tmp/info.txt"

  if [ -f "$ENV_FILE" ]; then
    load_env
    if [ "$PAYLOAD_SECRET" != "$secret" ]; then
      set_env PAYLOAD_SECRET "$secret"
      ok "PAYLOAD_SECRET взят из архива (им зашифрованы ключи «Подключений»)"
    fi
  else
    create_env "$secret"
  fi
  [ -n "$rev" ] && set_env REVALIDATE_SECRET "$rev"
  load_env
  ensure_db

  tables="$(psql "$DATABASE_URL" -Atqc "select count(*) from pg_tables where schemaname = 'public'" 2>/dev/null || echo 0)"
  if [ "${tables:-0}" -gt 0 ] && [ "${2:-1}" = 1 ]; then
    say "В базе $DB_NAME уже есть данные — они и загрузки в $MEDIA_DIR будут ЗАМЕНЕНЫ данными из архива."
    echo "  Сначала можно сделать бэкап текущих: ./scripts/local.sh backup"
    read -r -p "Напишите «заменить», чтобы продолжить: " answer
    [ "$answer" = "заменить" ] || { rm -rf "$tmp"; die "Отменено"; }
  fi
  stop >/dev/null

  say "Восстанавливаю базу"
  # Удаляем только объекты пользователя сайта в его базе; саму базу и другие базы не трогаем
  psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -qc 'DROP OWNED BY CURRENT_USER CASCADE' -c 'CREATE SCHEMA IF NOT EXISTS public' 2>/dev/null ||
    { rm -rf "$tmp"; die "Не удалось очистить базу $DB_NAME"; }
  if ! pg_restore --no-owner --no-privileges -d "$DATABASE_URL" "$tmp/db.dump" 2>"$tmp/restore.err"; then
    # Безвредно: схема public уже есть / принадлежит postgres. Всё остальное — настоящая ошибка
    errs="$(grep -E 'error:' "$tmp/restore.err" | grep -vE 'schema "?public"?|errors ignored on restore' || true)"
    if [ -n "$errs" ]; then
      cp "$tmp/restore.err" "$STATE/restore-errors.log"
      rm -rf "$tmp"
      die "pg_restore сообщил об ошибках (полностью — в $STATE/restore-errors.log):
$(echo "$errs" | head -n 10)"
    fi
  fi
  users="$(psql "$DATABASE_URL" -Atqc 'select count(*) from users' 2>/dev/null || echo '?')"
  [ "$(psql "$DATABASE_URL" -Atqc "select to_regclass('public.payload_migrations') is not null" 2>/dev/null)" = t ] ||
    { rm -rf "$tmp"; die "После восстановления в базе нет таблиц Payload — архив не от этого сайта?"; }
  ok "база восстановлена: пользователей в админке — $users"

  say "Восстанавливаю загрузки"
  mkdir -p "$MEDIA_DIR"
  find "$MEDIA_DIR" -mindepth 1 -delete
  tar -xzf "$tmp/media.tar.gz" -C "$MEDIA_DIR"
  ok "загрузки: $(find "$MEDIA_DIR" -type f | wc -l | tr -d ' ') файлов"
  rm -rf "$tmp"
}

cmd_restore() {
  local archive="${1:-}"
  [ -f "$archive" ] || die "Укажите архив: ./scripts/local.sh restore .local/backups/antoha-….tar.gz"
  need_node
  need_postgres
  restore_data "$archive" 1
  "${PNPM[@]}" install --frozen-lockfile
  say "Миграции базы (если код новее архива)"
  "${PNPM[@]}" migrate
  # Страницы прошлой сборки собраны со старыми данными — пересобираем
  build
  start
  say "Восстановлено из $(basename "$archive")."
}

# ───────── Автозапуск и бэкапы по расписанию ─────────

cmd_autostart() {
  case "${1:-}" in
    on)
      need_node
      load_env
      [ -f .next/standalone/server.js ] || die "Нет сборки. Сначала: ./scripts/local.sh setup"
      command -v systemctl >/dev/null || die "Нет systemd — автозапуск этим скриптом не настроить"
      sysd show-environment >/dev/null 2>&1 ||
        die "Не отвечает systemd вашего пользователя (systemctl --user). Зайдите по SSH заново (не через su/sudo -i) и повторите."
      local me
      me="$(id -un)"
      if [ "$(loginctl show-user "$me" -P Linger 2>/dev/null)" != yes ]; then
        say "  Чтобы сайт работал без вашего входа по SSH и поднимался после перезагрузки — одна команда sudo:"
        sudo loginctl enable-linger "$me" || die "Не удалось включить linger для $me"
      fi
      ok "службы пользователя $me работают и без входа (linger)"
      # Запущенное вручную останавливаем, дальше сервером и Caddy управляет systemd
      stop >/dev/null
      write_units
      start
      say "Автозапуск включён: сайт поднимется после перезагрузки и перезапустится при сбое."
      echo "  Состояние: systemctl --user status $UNIT_SITE    Журнал: ./scripts/local.sh logs"
      ;;
    off)
      need_node
      load_env
      if autostart_on; then
        sysd disable --now "$UNIT_SITE" "$UNIT_CADDY" >/dev/null 2>&1 || true
        rm -f "$UNIT_DIR/$UNIT_SITE" "$UNIT_DIR/$UNIT_CADDY"
        sysd daemon-reload
      fi
      ok "автозапуск выключен"
      start
      ;;
    *) die "./scripts/local.sh autostart on|off" ;;
  esac
}

CRON_TAG="# antoha_site backup ($ROOT)"
cmd_autobackup() {
  command -v crontab >/dev/null || die "Нет cron (Ubuntu: sudo apt install cron)"
  local current
  current="$(crontab -l 2>/dev/null | grep -vF "$CRON_TAG" || true)"
  case "${1:-}" in
    on)
      mkdir -p "$BACKUP_DIR"
      printf '%s\n%s\n' "$current" "30 4 * * * $ROOT/scripts/local.sh backup --keep 14 >>$BACKUP_DIR/backup.log 2>&1 $CRON_TAG" |
        sed '/^$/d' | crontab -
      ok "ежедневный бэкап в 04:30 → $BACKUP_DIR (хранятся 14 последних, журнал backup.log)"
      warn "архивы лежат на этом же сервере — раз в неделю копируйте свежий к себе (команда — в README)"
      ;;
    off)
      printf '%s\n' "$current" | sed '/^$/d' | crontab -
      ok "ежедневный бэкап выключен (архивы не удалены)"
      ;;
    *) die "./scripts/local.sh autobackup on|off" ;;
  esac
}

cmd_seed() {
  need_node
  load_env
  "${PNPM[@]}" seed:v4
  running && node -e 'fetch(process.argv[1],{method:"POST"}).catch(()=>{})' "http://127.0.0.1:$LOCAL_PORT/revalidate?secret=$REVALIDATE_SECRET"
  ok "наполнение обновлено"
}

cmd_status() {
  load_env
  if running; then ok "сайт работает (PID $(server_pid)), внутри: http://127.0.0.1:$LOCAL_PORT"; else warn "остановлен. Запуск: ./scripts/local.sh start"; fi
  if [ -n "${PUBLIC_HOST:-}" ]; then
    if [ "${PUBLIC_TLS:-self}" = system ]; then
      ok "снаружи: $SITE_URL (HTTPS — системный Caddy)"
      ok "сертификат: $(cert_info)"
    elif caddy_alive; then
      ok "снаружи: $SITE_URL (HTTPS — Caddy, PID $(caddy_pid))"
      ok "сертификат: $(cert_info)"
    else
      warn "режим public, но HTTPS не запущен: ./scripts/local.sh start"
    fi
  fi
  if autostart_on; then ok "автозапуск: включён (systemd --user)"; else warn "автозапуск: выключен (./scripts/local.sh autostart on)"; fi
  local last
  # shellcheck disable=SC2012
  last="$(ls -1t "$BACKUP_DIR"/antoha-*.tar.gz 2>/dev/null | head -n 1)"
  if [ -n "$last" ]; then ok "последний бэкап: $(basename "$last")"; else warn "бэкапов нет (./scripts/local.sh backup)"; fi
  if command -v crontab >/dev/null && crontab -l 2>/dev/null | grep -qF "$CRON_TAG"; then ok "бэкап по расписанию: каждый день в 04:30"; fi
}

cmd_public() {
  local host="" pub_port="" tls="" www="" index="" arg
  for arg in "$@"; do
    case "$arg" in
      --system-caddy) tls=system ;;
      --own-caddy | --self-signed) tls=self ;;
      --www) www=1 ;;
      --index) index=1 ;;
      --*) die "Неизвестный ключ $arg" ;;
      *) if [[ "$arg" =~ ^[0-9]+$ ]]; then pub_port="$arg"; else host="$arg"; fi ;;
    esac
  done
  [ -n "$host" ] || die "Укажите адрес: ./scripts/local.sh public 176.222.54.202 [--system-caddy] или ./scripts/local.sh public antonvedet.ru"
  need_node
  load_env
  local given="$host"
  is_ip "$host" || host="$(to_ascii_host "$host")"
  is_ip "$host" || is_domain "$host" || die "«$given» — не IP-адрес и не домен. Пример: ./scripts/local.sh public antonvedet.ru или ./scripts/local.sh public 212.193.191.223 443"
  [ -n "$tls" ] || tls="${PUBLIC_TLS:-self}"
  need_postgres
  # Без администратора любой, кто первым откроет /admin снаружи, создаст себе учётку с полными правами
  local users
  users="$(psql "$DATABASE_URL" -Atqc 'select count(*) from users' 2>/dev/null || echo 0)"
  [ "${users:-0}" -gt 0 ] 2>/dev/null ||
    die "В админке ещё нет ни одного пользователя — открывать сайт наружу нельзя: первый, кто зайдёт на /admin, станет администратором.
  Откройте ${SITE_URL}/admin на этом компьютере, создайте администратора и повторите команду."
  ok "в админке есть пользователи: $users"

  # Домен — только на стандартном 443 (иначе Let's Encrypt не проверит); IP — как раньше, порт по умолчанию прежний
  if is_domain "$host"; then
    pub_port="${pub_port:-443}"
    [ "$pub_port" = 443 ] || die "Для домена — только порт 443 (адрес https://$host без номера порта)"
    check_dns "$host"
  else
    pub_port="${pub_port:-${PUBLIC_PORT:-$LOCAL_PORT}}"
  fi
  local node_port="$LOCAL_PORT" old_url="$SITE_URL" http=""
  [[ "$pub_port" =~ ^[0-9]+$ ]] && { [ "$pub_port" -ge 1024 ] || [ "$pub_port" = 443 ]; } ||
    die "Порт — 443 или число от 1024"
  [ "$tls" = system ] || ensure_caddy
  stop >/dev/null
  # Снаружи остаётся прежний порт, а сам сайт переезжает на соседний внутренний — только 127.0.0.1
  [ "$node_port" = "$pub_port" ] && node_port="$(free_port $((pub_port + 1)))"
  [ "$node_port" -ge 1024 ] || node_port="$(free_port "$DEFAULT_PORT")"
  # В режиме system порт снаружи держит системный Caddy (если блок уже добавлен) — это нормально
  if [ "$tls" != system ]; then
    port_free "$pub_port" 0.0.0.0 || die "Порт $pub_port занят другой программой (проверить: sudo ss -tlnp | grep :$pub_port).
  Если это системный Caddy — ./scripts/local.sh public $host --system-caddy"
    if [ "$pub_port" = 443 ]; then
      if port_free 80 0.0.0.0; then http=1; else warn "порт 80 занят — без перенаправления http → https (сертификат получим через 443)"; fi
    fi
  fi

  set_env LOCAL_PORT "$node_port"
  set_env PUBLIC_HOST "$host"
  set_env PUBLIC_PORT "$pub_port"
  set_env PUBLIC_TLS "$tls"
  if [ -n "$http" ]; then set_env PUBLIC_HTTP 1; else unset_env PUBLIC_HTTP; fi
  if [ -n "$www" ]; then set_env PUBLIC_WWW 1; else unset_env PUBLIC_WWW; fi
  if [ -n "$index" ]; then set_env PUBLIC_INDEX 1; else unset_env PUBLIC_INDEX; fi
  unset PUBLIC_HTTP PUBLIC_WWW PUBLIC_INDEX
  if [ "$pub_port" = 443 ]; then set_env SITE_URL "https://$host"; else set_env SITE_URL "https://$host:$pub_port"; fi
  load_env
  # Адрес сайта зашит в сборку (ссылки, canonical, Secure-cookie админки): пересобираем, только если он изменился
  if [ "$old_url" != "$SITE_URL" ] || [ ! -f .next/standalone/server.js ]; then build; else ok "адрес сайта не изменился — сборка прежняя"; fi
  refresh_units
  start
  public_hints
}

# Домен должен указывать на этот сервер, иначе Let's Encrypt откажет (Caddy будет повторять попытки сам)
check_dns() {
  local resolved mine
  resolved="$(getent ahostsv4 "$1" 2>/dev/null | awk '{print $1}' | sort -u | tr '\n' ' ' || true)"
  mine="$(ip -4 -o addr show 2>/dev/null | awk '{print $4}' | cut -d/ -f1 | tr '\n' ' ' || true)"
  if [ -z "$resolved" ]; then
    warn "у $1 пока нет A-записи — сертификат выпустится, когда DNS заработает (у регистратора: A $1 → IP этого сервера)"
  elif ! printf ' %s ' "$mine" | grep -qE " ($(echo "$resolved" | sed 's/ *$//; s/ /|/g; s/\./\\./g')) "; then
    warn "$1 указывает на $resolved, а на сетевой карте сервера: $mine. Если $resolved — внешний IP из панели хостинга (сервер за NAT), всё в порядке; иначе исправьте A-запись у регистратора"
  else
    ok "DNS: $1 → $resolved"
  fi
}

# Какой сертификат сейчас отдаёт внешний адрес (подключаемся к нему с этого же компьютера)
cert_info() {
  node -e '
    const t=require("tls").connect({host:process.argv[1],port:+process.argv[2],rejectUnauthorized:false},()=>{
      const c=t.getPeerCertificate(), who=[c.issuer?.O,c.issuer?.CN].filter(Boolean).join(" / ");
      console.log(`${who}, до ${new Date(c.valid_to).toLocaleString("ru-RU")}${t.authorized?"":" (браузеры ему не доверяют)"}`);t.end()});
    t.setTimeout(5000,()=>{console.log("нет ответа");t.destroy()});t.on("error",e=>console.log(e.message))' "$PUBLIC_HOST" "$PUBLIC_PORT" 2>/dev/null
}

public_hints() {
  echo
  say "Сайт открыт снаружи: $SITE_URL"
  if [ "${PUBLIC_TLS:-self}" = system ]; then
    write_system_block
    echo "  • HTTPS даёт системный Caddy (тот же сертификат Let's Encrypt, что у $PUBLIC_HOST на 443). Свой Caddy остановлен."
    echo "    Блок для него готов: $SYSTEM_BLOCK. Если ещё не добавлен — одна команда (с копией прежнего файла):"
    echo
    echo "      grep -q antoha_site /etc/caddy/Caddyfile || { sudo cp /etc/caddy/Caddyfile /etc/caddy/Caddyfile.bak-antoha && \\"
    echo "        sudo tee -a /etc/caddy/Caddyfile < $SYSTEM_BLOCK >/dev/null; } && \\"
    echo "      sudo caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile && sudo systemctl reload caddy"
    echo
    echo "    Не прошла проверка — вернуть как было: sudo cp /etc/caddy/Caddyfile.bak-antoha /etc/caddy/Caddyfile"
  else
    if [ "$PUBLIC_PORT" = 443 ]; then
      echo "  • Сертификат Let's Encrypt Caddy получает сам (первый раз — до минуты; журнал: $CADDY_LOG)."
    else
      echo "  • Сертификат свой, поэтому браузер один раз предупредит «Подключение не защищено» → «Дополнительно» → «Перейти»."
      echo "    Без предупреждения: порт 443 (./scripts/local.sh public $PUBLIC_HOST 443) или системный Caddy (--system-caddy)"
    fi
  fi
  if [ "${PUBLIC_INDEX:-}" = 1 ]; then
    echo "  • Поисковикам открыто. Проверьте ещё «Настройки сайта → Сайт и SEO → Разрешить индексировать»."
  else
    echo "  • Поисковики сайт не индексируют (X-Robots-Tag: noindex). Открыть при запуске: та же команда с --index."
  fi
  if command -v ip >/dev/null && ! ip -4 -o addr show 2>/dev/null | awk '{print $4}' | cut -d/ -f1 | grep -qx "$PUBLIC_HOST"; then
    local lan
    lan="$(ip -4 -o route get 1.1.1.1 2>/dev/null | awk '{for(i=1;i<=NF;i++) if($i=="src") print $(i+1)}' || true)"
    warn "адреса $PUBLIC_HOST нет на сетевой карте (здесь ${lan:-локальный адрес}) — сервер за NAT хостинга или за роутером."
    if [ "$PUBLIC_PORT" = 443 ]; then
      echo "    Нужно, чтобы TCP 80 и 443 снаружи доходили до ${lan:-этого сервера}. Проверка: ./scripts/local.sh status — если «сертификат: Let's Encrypt», доходят."
    else
      echo "    Нужен проброс TCP $PUBLIC_PORT → ${lan:-этот компьютер}:$PUBLIC_PORT (роутер или панель хостинга)."
    fi
  fi
  if command -v ufw >/dev/null && systemctl is-active --quiet ufw 2>/dev/null; then
    if [ "$PUBLIC_PORT" = 443 ]; then
      warn "если включён брандмауэр ufw — разрешите порты: sudo ufw allow 80,443/tcp"
    else
      warn "если включён брандмауэр ufw — разрешите порт: sudo ufw allow $PUBLIC_PORT/tcp"
    fi
  fi
  echo "  • Проверьте с телефона через мобильный интернет (не Wi-Fi): $SITE_URL"
  echo "  • Закрыть доступ снаружи: ./scripts/local.sh private"
}

cmd_private() {
  need_node
  load_env
  [ -n "${PUBLIC_HOST:-}" ] || {
    ok "сайт и так только на этом компьютере: $SITE_URL"
    return
  }
  if [ "${PUBLIC_TLS:-self}" = system ] && ! port_free "$PUBLIC_PORT" 0.0.0.0; then
    die "Порт $PUBLIC_PORT держит системный Caddy. Сначала уберите из /etc/caddy/Caddyfile блок «Сайт Антона Лешко» (между строками «── … antoha_site …»)
  и выполните: sudo systemctl reload caddy — затем повторите ./scripts/local.sh private"
  fi
  stop >/dev/null
  local port="$PUBLIC_PORT"
  [ "$port" -ge 1024 ] || port="$LOCAL_PORT" # с 443 сайт возвращается на свой внутренний порт
  set_env LOCAL_PORT "$port"
  set_env SITE_URL "http://127.0.0.1:$port"
  unset_env PUBLIC_HOST
  unset_env PUBLIC_PORT
  unset_env PUBLIC_TLS
  unset_env PUBLIC_HTTP
  unset_env PUBLIC_WWW
  unset_env PUBLIC_INDEX
  unset PUBLIC_HOST PUBLIC_PORT PUBLIC_TLS PUBLIC_HTTP PUBLIC_WWW PUBLIC_INDEX
  load_env
  build
  refresh_units
  start
  say "Доступ снаружи закрыт. Сайт: $SITE_URL"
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
  setup) shift && cmd_setup "$@" ;;
  start) need_node && start ;;
  stop) stop ;;
  status) cmd_status ;;
  logs) cmd_logs ;;
  seed) cmd_seed ;;
  update) cmd_update ;;
  reset) cmd_reset ;;
  public) shift && cmd_public "$@" ;;
  private) cmd_private ;;
  backup) shift && cmd_backup "$@" ;;
  restore) shift && cmd_restore "$@" ;;
  autostart) shift && cmd_autostart "$@" ;;
  autobackup) shift && cmd_autobackup "$@" ;;
  *) sed -n '2,/^# Изоляция/p' "$0" | sed '$d' | sed 's/^# \{0,1\}//' ;;
esac
