#!/usr/bin/env bash
set -euo pipefail

echo "==> Legacy-Prozesse stoppen (spyps, spyps-app)…"

if command -v pm2 >/dev/null 2>&1; then
  pm2 stop spyps 2>/dev/null || true
  pm2 stop spyps-app 2>/dev/null || true
  pm2 delete spyps 2>/dev/null || true
  pm2 delete spyps-app 2>/dev/null || true
  pm2 save || true
  echo "    PM2 Legacy-Prozesse entfernt."
else
  echo "    pm2 nicht gefunden — übersprungen."
fi

# Alte Produktions-Next-Instanz (falls anderer Name)
for OLD in spyps-web spyps-next spyps-prod; do
  pm2 stop "$OLD" 2>/dev/null || true
  pm2 delete "$OLD" 2>/dev/null || true
done

echo "==> Legacy stillgelegt."
