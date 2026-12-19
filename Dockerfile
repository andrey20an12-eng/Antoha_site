# Сайт Антона Лешко: Next.js + Payload. Самодостаточный образ — запускается на любом VPS с Docker.
FROM node:24.22.3-alpine AS base
RUN apk add --no-cache libc6-compat && corepack enable

FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

FROM base AS builder
LABEL project=antoha-site
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Сборка идёт без базы: страницы собираются на текстах по умолчанию,
# а после старта контейнер сам пересобирает их с реальными данными (см. docker-entrypoint.sh).
ENV NEXT_TELEMETRY_DISABLED=1 \
    PAYLOAD_SECRET=build-time-only \
    DATABASE_URL=postgres://build:build@127.0.0.1:1/build \
    SITE_URL=http://localhost:3000
RUN pnpm build

FROM node:24.22.3-alpine AS runner
LABEL project=antoha-site
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0 MEDIA_DIR=/app/media
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs \
    && mkdir -p /app/media /app/.next && chown -R nextjs:nodejs /app
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --chown=nextjs:nodejs docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:3000/robots.txt || exit 1
ENTRYPOINT ["/bin/sh", "/usr/local/bin/docker-entrypoint.sh"]
