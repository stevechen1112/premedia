#!/usr/bin/env bash
set -euo pipefail

SERVER="${DEPLOY_SERVER:-root@172.234.81.199}"

echo "==> WARNING: This will remove existing apps on $SERVER"
echo "    Stopping services and cleaning /opt/premedia, docker project, pm2, nginx site..."

ssh "$SERVER" "bash -s" <<'REMOTE'
set -euo pipefail

pm2 delete all 2>/dev/null || true
pm2 save 2>/dev/null || true

if [ -d /opt/premedia/backend ]; then
  cd /opt/premedia/backend && docker compose down -v 2>/dev/null || true
fi

docker stop $(docker ps -aq) 2>/dev/null || true
docker rm $(docker ps -aq) 2>/dev/null || true
docker volume prune -f 2>/dev/null || true

rm -rf /opt/premedia
rm -rf /var/www/*
rm -f /etc/nginx/sites-enabled/default
rm -f /etc/nginx/sites-enabled/premedia
rm -f /etc/nginx/sites-available/premedia

systemctl reload nginx 2>/dev/null || true

echo "Server cleaned."
REMOTE

echo "==> Clean complete."
