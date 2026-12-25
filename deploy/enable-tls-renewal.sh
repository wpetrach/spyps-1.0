#!/bin/sh
set -eu
admin() {
  if [ "$(id -u)" = 0 ]; then
    "$@"
  else
    sudo -n "$@"
  fi
}

admin test -s /etc/letsencrypt/renewal/spyps.com.conf
admin docker exec spyps-nginx nginx -t
# Standalone renewal stops this proxy. Bring it back if a hook fails.
restore_proxy() {
  if [ "$(admin docker inspect --format '{{.State.Running}}' spyps-nginx)" = false ]; then
    admin docker start spyps-nginx
  fi
}
trap restore_proxy EXIT

admin certbot renew --cert-name spyps.com --non-interactive --dry-run
admin docker exec spyps-nginx nginx -t
admin certbot renew --cert-name spyps.com --non-interactive
admin docker exec spyps-nginx nginx -s reload

admin systemctl enable --now certbot.timer
admin systemctl is-enabled --quiet certbot.timer
admin systemctl is-active --quiet certbot.timer
admin systemctl list-timers --all --no-pager certbot.timer
