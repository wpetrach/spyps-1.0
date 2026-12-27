#!/usr/bin/env bash
# SPYPS — SSL-Zertifikat erneuern (spyps.com)
# Auf dem Server als root ausführen: sudo bash deploy/fix-ssl.sh
set -euo pipefail

DOMAIN="${DOMAIN:-spyps.com}"

require_cmd() {
  command -v "$1" >/dev/null 2>&1 || { echo "Fehlt: $1"; exit 1; }
}

require_cmd certbot
require_cmd nginx
require_cmd openssl

echo "==> Aktuelles Zertifikat für ${DOMAIN}"
if [[ -f "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem" ]]; then
  openssl x509 -in "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem" -noout -dates
else
  echo "    Kein Zertifikat unter /etc/letsencrypt/live/${DOMAIN}/ gefunden."
fi

echo "==> Zertifikat erneuern…"
certbot renew --cert-name "${DOMAIN}" --force-renewal --no-random-sleep-on-renew

echo "==> nginx testen & neu laden…"
nginx -t
systemctl reload nginx

echo "==> Neues Zertifikat"
openssl x509 -in "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem" -noout -dates

echo "==> HTTPS-Verifikation"
if curl -fsSL "https://${DOMAIN}/api/health" | grep -q '"status":"ok"'; then
  echo "OK  https://${DOMAIN}/api/health"
else
  echo "FAIL https://${DOMAIN}/api/health"
  exit 1
fi

echo "==> SSL erfolgreich erneuert."
