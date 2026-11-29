# Etapa 1: compilación con Node 22 + pnpm
FROM node:22-alpine AS builder

WORKDIR /app

RUN corepack enable && corepack prepare pnpm@latest --activate

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml* ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build && \
    mkdir -p /app/dist-out && \
    BROWSER_DIR=$(find dist -maxdepth 2 -type d -name browser | head -n 1) && \
    if [ -n "$BROWSER_DIR" ]; then cp -r "$BROWSER_DIR"/. /app/dist-out/; else cp -r dist/*/. /app/dist-out/; fi

# Etapa 2: Nginx sirviendo el SPA + proxy a Django
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist-out /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]