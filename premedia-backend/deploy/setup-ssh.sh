#!/usr/bin/env bash
set -euo pipefail

SERVER="${DEPLOY_SERVER:-root@172.234.81.199}"
KEY="${HOME}/.ssh/id_ed25519.pub"

if [ ! -f "$KEY" ]; then
  ssh-keygen -t ed25519 -C "premedia-deploy" -f "${HOME}/.ssh/id_ed25519" -N ""
fi

mkdir -p ~/.ssh
chmod 700 ~/.ssh

if ! grep -q "172.234.81.199" ~/.ssh/config 2>/dev/null; then
  cat >> ~/.ssh/config <<EOF

Host premedia
    HostName 172.234.81.199
    User root
    IdentityFile ~/.ssh/id_ed25519
    IdentitiesOnly yes
EOF
  chmod 600 ~/.ssh/config
fi

echo "==> Copying SSH public key to $SERVER"
echo "    (請在提示時輸入 root 密碼)"
ssh-copy-id -i "$KEY" root@172.234.81.199

echo "==> Testing passwordless login..."
ssh root@172.234.81.199 "echo SSH key login OK"

echo "==> Done. 之後可用: ssh premedia  或  ./deploy/deploy.sh"
