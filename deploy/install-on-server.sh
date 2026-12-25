#!/usr/bin/env bash
# SPYPS — Installation auf 178.105.117.52 (ein Server für alles)
# Als root auf dem Server ausführen (nach git clone):
#   git clone -b cursor/spyps-7-sprachen-i18n-1da0 https://github.com/wpetrach/spyps-1.0.git /var/www/spyps-1.0
#   cd /var/www/spyps-1.0 && sudo bash deploy/install-on-server.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

if [[ -f "${SCRIPT_DIR}/.env" ]]; then
  # shellcheck disable=SC1091
  source "${SCRIPT_DIR}/.env"
fi

APP_ROOT="${APP_ROOT:-/var/www/spyps-1.0}"
DOMAIN="${DOMAIN:-spyps.com}"
FRONTEND_PORT="${FRONTEND_PORT:-3000}"
BACKEND_PORT="${BACKEND_PORT:-4000}"
GIT_REPO="${GIT_REPO:-https://github.com/wpetrach/spyps-1.0.git}"
GIT_BRANCH="${GIT_BRANCH:-cursor/spyps-7-sprachen-i18n-1da0}"

echo "=============================================="
echo " SPYPS Deploy — ein Server (${DOMAIN})"
echo " App-Root: ${APP_ROOT}"
echo " Frontend: :${FRONTEND_PORT}  Backend: :${BACKEND_PORT}"
echo "=============================================="

require_cmd() {
  command -v "$1" >/dev/null 2>&1 || { echo "Fehlt: $1"; exit 1; }
}

require_cmd git
require_cmd node
require_cmd npm
require_cmd pm2
require_cmd nginx

# --- 1. Code holen ---
if [[ -d "${APP_ROOT}/.git" ]]; then
  echo "==> Git pull in ${APP_ROOT}"
  git -C "${APP_ROOT}" fetch origin
  git -C "${APP_ROOT}" checkout "${GIT_BRANCH}"
  git -C "${APP_ROOT}" pull origin "${GIT_BRANCH}"
else
  echo "==> Repository klonen nach ${APP_ROOT}"
  mkdir -p "$(dirname "${APP_ROOT}")"
  git clone --branch "${GIT_BRANCH}" "${GIT_REPO}" "${APP_ROOT}"
fi

cd "${APP_ROOT}"

# --- 2. Legacy stoppen ---
bash "${APP_ROOT}/deploy/retire-legacy.sh"

# --- 3. Frontend bauen ---
echo "==> Frontend installieren & bauen…"
cd "${APP_ROOT}/frontend"
npm ci
npm run build

# --- 4. PM2 Frontend starten ---
echo "==> PM2 spyps-frontend starten…"
cd "${APP_ROOT}"
pm2 delete spyps-frontend 2>/dev/null || true
pm2 start ecosystem.config.cjs --only spyps-frontend
pm2 save

# Backend nicht anfassen, falls bereits läuft
if pm2 describe spyps-backend >/dev/null 2>&1; then
  echo "==> spyps-backend läuft bereits — unverändert."
else
  echo "==> Hinweis: spyps-backend nicht in PM2 gefunden."
  echo "    Stelle sicher, dass das Backend auf Port ${BACKEND_PORT} läuft."
fi

# --- 5. nginx konfigurieren ---
NGINX_SRC="${APP_ROOT}/deploy/nginx/spyps.com.conf"
NGINX_DST="/etc/nginx/sites-available/spyps.com"

echo "==> nginx konfigurieren…"
sed \
  -e "s/127.0.0.1:3000/127.0.0.1:${FRONTEND_PORT}/g" \
  -e "s/127.0.0.1:4000/127.0.0.1:${BACKEND_PORT}/g" \
  "${NGINX_SRC}" > /tmp/spyps.com.conf

if [[ -f /etc/letsencrypt/live/${DOMAIN}/fullchain.pem ]]; then
  cp /tmp/spyps.com.conf "${NGINX_DST}"
else
  echo "==> Warnung: Let's Encrypt Zertifikat nicht gefunden."
  echo "    nginx-Config manuell prüfen: ${NGINX_DST}"
  cp /tmp/spyps.com.conf "${NGINX_DST}" || true
fi

ln -sf "${NGINX_DST}" /etc/nginx/sites-enabled/spyps.com
nginx -t
systemctl reload nginx

# --- 5b. SSL erneuern falls abgelaufen ---
if command -v certbot >/dev/null 2>&1; then
  echo "==> SSL-Zertifikat prüfen…"
  bash "${APP_ROOT}/deploy/fix-ssl.sh"
fi

# --- 6. Verifikation ---
echo "==> Deployment-Verifikation…"
DOMAIN="${DOMAIN}" bash "${APP_ROOT}/deploy/verify-deployment.sh"

echo ""
echo "=============================================="
echo " SPYPS erfolgreich auf einem Server deployed."
echo " Frontend: https://${DOMAIN}/en"
echo " Backend:  https://${DOMAIN}/api/health"
echo "=============================================="
