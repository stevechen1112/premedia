#!/usr/bin/env bash
set -euo pipefail

SERVER="${DEPLOY_SERVER:-root@172.234.81.199}"
REMOTE_DIR="/opt/premedia"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
BACKEND_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
FRONTEND_DIR="$(cd "$BACKEND_DIR/../future-media-pulse" && pwd)"

echo "==> Deploy target: $SERVER:$REMOTE_DIR"

ssh "$SERVER" "mkdir -p $REMOTE_DIR/backend $REMOTE_DIR/frontend"

echo "==> Sync backend..."
rsync -avz --delete \
  --exclude node_modules \
  --exclude admin/node_modules \
  --exclude .env \
  --exclude uploads \
  "$BACKEND_DIR/" "$SERVER:$REMOTE_DIR/backend/"

echo "==> Build frontend locally..."
cd "$FRONTEND_DIR"
VITE_API_BASE_URL="" npm run build

echo "==> Sync frontend dist..."
rsync -avz --delete "$FRONTEND_DIR/dist/" "$SERVER:$REMOTE_DIR/frontend/dist/"

echo "==> Remote setup..."
ssh "$SERVER" "bash -s" <<'REMOTE'
set -euo pipefail
REMOTE_DIR="/opt/premedia"
cd "$REMOTE_DIR/backend"

export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq nginx rsync openssl curl ca-certificates gnupg lsb-release 2>/dev/null || true

if ! command -v node >/dev/null; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi

if ! command -v docker >/dev/null; then
  curl -fsSL https://get.docker.com | sh
  systemctl enable docker
  systemctl start docker
fi

if ! command -v pm2 >/dev/null; then
  npm install -g pm2
  pm2 startup systemd -u root --hp /root 2>/dev/null || true
fi

if [ ! -f .env ]; then
  JWT_SECRET=$(openssl rand -hex 32)
  cat > .env <<EOF
DATABASE_URL="postgresql://premedia:premedia@127.0.0.1:5433/premedia"
JWT_SECRET="$JWT_SECRET"
JWT_ACCESS_EXPIRES="15m"
JWT_REFRESH_EXPIRES="7d"
PORT=3000
CORS_ORIGIN="http://172.234.81.199"
ADMIN_EMAIL="admin@premedia.local"
ADMIN_PASSWORD="admin123456"
EOF
fi

docker compose up -d
npm install
cd admin && npm install && npm run build && cd ..

npx prisma migrate deploy
npx prisma generate
# 僅首次部署時手動執行 npm run db:seed，避免每次部署清空資料
npm prune --omit=dev

mkdir -p uploads
pm2 delete premedia-api 2>/dev/null || true
pm2 start deploy/ecosystem.config.cjs
pm2 save

cp deploy/nginx-premedia.conf /etc/nginx/sites-available/premedia
ln -sf /etc/nginx/sites-available/premedia /etc/nginx/sites-enabled/premedia
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx

echo "Deploy complete."
REMOTE

echo "==> Done: http://172.234.81.199"
echo "    Admin: http://172.234.81.199/admin/"
