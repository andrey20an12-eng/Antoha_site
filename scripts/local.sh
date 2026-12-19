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
#   ./scripts/local.sh private                  вернуть только http://127.0.0.1:3010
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
    # Сервер уходит в фон и живёт после закрытия терминала
    (
      cd .next/standalone || exit 1
      NODE_ENV=production PORT="$LOCAL_PORT" HOSTNAME=127.0.0.1 exec nohup node server.js </dev/null >>"$LOG_FILE" 2>&1
    ) &
    echo $! >"$PID_FILE"
    # Готов, когда отвечает запрос к базе: robots.txt отдаётся и без неё, и сервер мог упасть следом
    local rc=0
    wait_url "$node_url/api/pages?limit=1&depth=0" 60 running || rc=$?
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
  if [ -n "${PUBLIC_HOST:-}" ] && [ "${PUBLIC_TLS:-self}" != system ]; then start_caddy; fi
  ok "сайт: $SITE_URL   админка: $SITE_URL/admin"
}

stop() {
  local pid any=""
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

write_caddyfile() {
  cat >"$CADDYFILE" <<EOF
# Создано scripts/local.sh public — не править вручную, перезапишется
{
	admin off
	persist_config off
	# Без перенаправлений с порта 80: снаружи слушаем только $PUBLIC_PORT
	auto_https disable_redirects
	# В систему корневой сертификат не ставим
	skip_install_trust
	servers {
		protocols h1 h2
	}
}

(site) {
	encode zstd gzip
	header {
		# Это не боевой адрес: закрыто от поисковиков, чтобы не было дублей будущего домена
		X-Robots-Tag "noindex, nofollow"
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

https://$PUBLIC_HOST:$PUBLIC_PORT {
	# Свой сертификат (локальный центр Caddy в .local/caddy): Let's Encrypt для IP проверяет только порты 80/443
	tls internal
	import site
}

# С самого компьютера — всегда свой сертификат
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
  cat >"$SYSTEM_BLOCK" <<EOF

# ── Сайт Антона Лешко (antoha_site, scripts/local.sh public --system-caddy). Убрать — удалить этот блок ──
$PUBLIC_HOST:$PUBLIC_PORT {
	tls {
		issuer acme {
			profile shortlived
		}
	}
	encode zstd gzip
	header {
		# Не боевой адрес: закрыто от поисковиков
		X-Robots-Tag "noindex, nofollow"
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
# ── конец блока antoha_site ──
EOF
}

start_caddy() {
  if caddy_alive; then
    ok "HTTPS уже работает (Caddy, PID $(caddy_pid))"
    return
  fi
  [ -x "$CADDY_BIN" ] || die "Нет Caddy. Выполните: ./scripts/local.sh public $PUBLIC_HOST"
  port_free "$PUBLIC_PORT" 0.0.0.0 || die "Порт $PUBLIC_PORT занят другой программой (проверить: ss -tlnp | grep :$PUBLIC_PORT)."
  write_caddyfile
  (
    cd "$STATE" || exit 1
    XDG_DATA_HOME="$STATE/caddy" XDG_CONFIG_HOME="$STATE/caddy" HOME="$STATE/caddy" \
      exec nohup "$CADDY_BIN" run --config "$CADDYFILE" --adapter caddyfile </dev/null >>"$CADDY_LOG" 2>&1
  ) &
  echo $! >"$CADDY_PID"
  local rc=0
  wait_url "https://127.0.0.1:$PUBLIC_PORT/api/pages?limit=1&depth=0" 30 caddy_alive || rc=$?
  if [ "$rc" != 0 ]; then
    kill "$(caddy_pid)" 2>/dev/null || true
    rm -f "$CADDY_PID"
    die "HTTPS (Caddy) не поднялся. Последние строки $CADDY_LOG:
$(tail -n 15 "$CADDY_LOG")"
  fi
  ok "HTTPS на порту $PUBLIC_PORT (Caddy, PID $(caddy_pid))"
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
}

cmd_public() {
  local host="" pub_port="" tls="${PUBLIC_TLS:-}" arg
  for arg in "$@"; do
    case "$arg" in
      --system-caddy) tls=system ;;
      --own-caddy | --self-signed) tls=self ;;
      *.*.*.*) host="$arg" ;;
      *) pub_port="$arg" ;;
    esac
  done
  [[ "$host" =~ ^([0-9]{1,3}\.){3}[0-9]{1,3}$ ]] || die "Укажите IP-адрес компьютера: ./scripts/local.sh public 176.222.54.202 [--system-caddy]"
  need_node
  load_env
  [ -n "$tls" ] || tls="${PUBLIC_TLS:-self}"
  need_postgres
  # Без администратора любой, кто первым откроет /admin снаружи, создаст себе учётку с полными правами
  local users
  users="$(psql "$DATABASE_URL" -Atqc 'select count(*) from users' 2>/dev/null || echo 0)"
  [ "${users:-0}" -gt 0 ] 2>/dev/null ||
    die "В админке ещё нет ни одного пользователя — открывать сайт наружу нельзя: первый, кто зайдёт на /admin, станет администратором.
  Откройте ${SITE_URL}/admin на этом компьютере, создайте администратора и повторите команду."
  ok "в админке есть пользователи: $users"

  pub_port="${pub_port:-${PUBLIC_PORT:-$LOCAL_PORT}}"
  local node_port="$LOCAL_PORT" old_url="$SITE_URL"
  [[ "$pub_port" =~ ^[0-9]+$ ]] && [ "$pub_port" -ge 1024 ] || die "Порт должен быть числом от 1024 (порты ниже требуют sudo)"
  [ "$tls" = system ] || ensure_caddy
  stop >/dev/null
  # Снаружи остаётся прежний порт, а сам сайт переезжает на соседний внутренний — только 127.0.0.1
  [ "$node_port" = "$pub_port" ] && node_port="$(free_port $((pub_port + 1)))"
  # В режиме system порт снаружи держит системный Caddy (если блок уже добавлен) — это нормально
  if [ "$tls" != system ]; then
    port_free "$pub_port" 0.0.0.0 || die "Порт $pub_port занят другой программой (проверить: ss -tlnp | grep :$pub_port)"
  fi

  set_env LOCAL_PORT "$node_port"
  set_env PUBLIC_HOST "$host"
  set_env PUBLIC_PORT "$pub_port"
  set_env PUBLIC_TLS "$tls"
  set_env SITE_URL "https://$host:$pub_port"
  load_env
  # Адрес сайта зашит в сборку (ссылки, canonical, Secure-cookie админки): пересобираем, только если он изменился
  if [ "$old_url" != "$SITE_URL" ] || [ ! -f .next/standalone/server.js ]; then build; else ok "адрес сайта не изменился — сборка прежняя"; fi
  start
  public_hints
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
    echo "  • Сертификат свой, поэтому браузер один раз предупредит «Подключение не защищено» → «Дополнительно» → «Перейти»."
    echo "    Без предупреждения: если на порту 80/443 уже есть Caddy с сертификатом на этот IP — ./scripts/local.sh public $PUBLIC_HOST --system-caddy"
  fi
  echo "  • Поисковики сайт по этому адресу не индексируют (X-Robots-Tag: noindex)."
  if command -v ip >/dev/null && ! ip -4 -o addr show 2>/dev/null | awk '{print $4}' | cut -d/ -f1 | grep -qx "$PUBLIC_HOST"; then
    local lan
    lan="$(ip -4 -o route get 1.1.1.1 2>/dev/null | awk '{for(i=1;i<=NF;i++) if($i=="src") print $(i+1)}' || true)"
    warn "адреса $PUBLIC_HOST нет на этом компьютере (здесь ${lan:-локальный адрес}) — похоже, он за роутером."
    echo "    На роутере нужен проброс порта: TCP $PUBLIC_PORT → ${lan:-этот компьютер}:$PUBLIC_PORT."
  fi
  if command -v ufw >/dev/null && systemctl is-active --quiet ufw 2>/dev/null; then
    warn "если включён брандмауэр ufw — разрешите порт: sudo ufw allow $PUBLIC_PORT/tcp"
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
  set_env LOCAL_PORT "$port"
  set_env SITE_URL "http://127.0.0.1:$port"
  unset_env PUBLIC_HOST
  unset_env PUBLIC_PORT
  unset_env PUBLIC_TLS
  unset PUBLIC_HOST PUBLIC_PORT PUBLIC_TLS
  load_env
  build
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
  setup) cmd_setup ;;
  start) need_node && start ;;
  stop) stop ;;
  status) cmd_status ;;
  logs) cmd_logs ;;
  seed) cmd_seed ;;
  update) cmd_update ;;
  reset) cmd_reset ;;
  public) shift && cmd_public "$@" ;;
  private) cmd_private ;;
  *) sed -n '2,16p' "$0" | sed 's/^# \{0,1\}//' ;;
esac
