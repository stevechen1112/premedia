#!/usr/bin/env bash
set -euo pipefail

SERVER="${DEPLOY_SERVER:-root@172.234.81.199}"
DOMAIN="${DEPLOY_DOMAIN:-premierbiz.com.tw}"

echo "==> Setting up SSL for $DOMAIN on $SERVER"

# Step 1: HTTP-only config for certbot challenge
ssh "$SERVER" "bash -s" <<REMOTE
set -euo pipefail
DOMAIN="$DOMAIN"
mkdir -p /var/www/certbot

cat > /etc/nginx/sites-available/premedia <<'NGINX'
server {
    listen 80;
    server_name premierbiz.com.tw www.premierbiz.com.tw;

    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    location / {
        root /opt/premedia/frontend/dist;
        index index.html;
        try_files \$uri \$uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
    }

    location /admin/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
    }

    location /admin {
        return 301 /admin/;
    }
}
NGINX

ln -sf /etc/nginx/sites-available/premedia /etc/nginx/sites-enabled/premedia
nginx -t && systemctl reload nginx

apt-get update -qq
apt-get install -y -qq certbot python3-certbot-nginx 2>/dev/null || apt-get install -y certbot python3-certbot-nginx

certbot certonly --webroot -w /var/www/certbot \
  -d premierbiz.com.tw -d www.premierbiz.com.tw \
  --non-interactive --agree-tos -m admin@premierbiz.com.tw \
  --no-eff-email || certbot certonly --nginx \
  -d premierbiz.com.tw -d www.premierbiz.com.tw \
  --non-interactive --agree-tos -m admin@premierbiz.com.tw \
  --no-eff-email
REMOTE

# Step 2: Upload full HTTPS nginx config
scp /Users/yuchuchen/Desktop/premedia-backend/deploy/nginx-premedia.conf "$SERVER:/etc/nginx/sites-available/premedia"

ssh "$SERVER" "bash -s" <<'REMOTE'
set -euo pipefail

# Update backend CORS
ENV_FILE="/opt/premedia/backend/.env"
if [ -f "$ENV_FILE" ]; then
  sed -i 's|^CORS_ORIGIN=.*|CORS_ORIGIN="https://premierbiz.com.tw,https://www.premierbiz.com.tw,http://premierbiz.com.tw,http://www.premierbiz.com.tw"|' "$ENV_FILE"
  pm2 restart premedia-api
fi

nginx -t && systemctl reload nginx
echo "SSL setup complete."
REMOTE

echo "==> Done: https://premierbiz.com.tw"
