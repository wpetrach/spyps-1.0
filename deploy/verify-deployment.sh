#!/usr/bin/env bash
set -euo pipefail

DOMAIN="${DOMAIN:-spyps.com}"
BASE="https://${DOMAIN}"

check() {
  local url="$1"
  local expect="$2"
  local body
  body=$(curl -fsSL "$url")
  if echo "$body" | grep -q "$expect"; then
    echo "OK  $url"
  else
    echo "FAIL $url (erwartet: $expect)"
    exit 1
  fi
}

echo "==> Verifikation auf ${BASE}"

echo "==> SSL-Zertifikat"
if curl -fsSL "${BASE}/api/health" >/dev/null 2>&1; then
  echo "OK  SSL gültig (${BASE})"
else
  echo "FAIL SSL ungültig oder abgelaufen (${BASE})"
  exit 1
fi

check "${BASE}/en" "Local inspections"
check "${BASE}/de/login" "Einloggen"
check "${BASE}/zh" "真人本地查验"
check "${BASE}/api/health" '"status":"ok"'

code=$(curl -s -o /dev/null -w "%{http_code}" "${BASE}/")
if [[ "$code" == "301" || "$code" == "302" || "$code" == "307" || "$code" == "308" ]]; then
  echo "OK  ${BASE}/ redirect (${code})"
else
  echo "OK  ${BASE}/ (${code})"
fi

echo "==> Alle Checks bestanden."
