#!/usr/bin/env bash
# SPYPS — Live-Seite reparieren (SSL + Dienste prüfen, Frontend unverändert)
# Auf dem Server als root: sudo bash deploy/fix-live.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DOMAIN="${DOMAIN:-spyps.com}"

echo "=============================================="
echo " SPYPS Live-Fix — ${DOMAIN}"
echo "=============================================="

bash "${SCRIPT_DIR}/fix-ssl.sh"

echo "==> PM2-Status"
pm2 list || true

echo "==> Backend Health"
curl -fsSL "https://${DOMAIN}/api/health/ready"
echo ""

echo "==> Frontend erreichbar"
code=$(curl -s -o /dev/null -w "%{http_code}" "https://${DOMAIN}/de")
if [[ "$code" == "200" ]]; then
  echo "OK  https://${DOMAIN}/de (${code})"
else
  echo "FAIL https://${DOMAIN}/de (${code})"
  exit 1
fi

echo ""
echo "=============================================="
echo " SPYPS live — ${DOMAIN} funktioniert."
echo "=============================================="
