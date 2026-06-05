# SPYPS — Deployment auf einem Server (178.105.117.52)

Alle Komponenten laufen zentral auf **178.105.117.52**:

| Dienst | Port | PM2-Name |
|--------|------|----------|
| nginx | 80/443 | — |
| Frontend (Next.js, 7 Sprachen) | 3000 | `spyps-frontend` |
| Backend (bestehend) | 4000 | `spyps-backend` |

Legacy `spyps` und `spyps-app` werden beim Deploy gestoppt.

## Schnellstart auf dem Server

```bash
# Als root auf 178.105.117.52:
git clone -b cursor/spyps-7-sprachen-i18n-1da0 https://github.com/wpetrach/spyps-1.0.git /var/www/spyps-1.0
cd /var/www/spyps-1.0
cp deploy/.env.example deploy/.env   # bei Bedarf anpassen
sudo bash deploy/install-on-server.sh
```

## Manuell

```bash
bash deploy/retire-legacy.sh
cd frontend && npm ci && npm run build
cd .. && pm2 start ecosystem.config.cjs
sudo cp deploy/nginx/spyps.com.conf /etc/nginx/sites-available/spyps.com
sudo nginx -t && sudo systemctl reload nginx
bash deploy/verify-deployment.sh
```

## GitHub Actions (optional)

Repository-Secrets setzen:

- `DEPLOY_HOST` = `178.105.117.52`
- `DEPLOY_USER` = `root` (oder Deploy-User)
- `DEPLOY_SSH_KEY` = privater SSH-Key

Dann: Actions → „Deploy to 178.105.117.52“ → Run workflow.
