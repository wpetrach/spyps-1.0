const http = require("http");

const PORT = 3000;

const landingPage = `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>SPYPS – One-Click Deployment</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --bg: #050816;
      --bg-card: rgba(12, 19, 38, 0.96);
      --accent: #4ade80;
      --accent-soft: rgba(74, 222, 128, 0.15);
      --accent-strong: #22c55e;
      --text-main: #e5e7eb;
      --text-soft: #9ca3af;
      --border-soft: rgba(148, 163, 184, 0.35);
      --badge-bg: rgba(15, 23, 42, 0.9);
      --shadow-soft: 0 22px 60px rgba(15, 23, 42, 0.85);
      --radius-card: 22px;
    }

    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
                   sans-serif;
      min-height: 100vh;
      background: radial-gradient(circle at top, #111827 0%, #020617 55%, #000 100%);
      color: var(--text-main);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      -webkit-font-smoothing: antialiased;
    }

    .wrap {
      width: 100%;
      max-width: 960px;
    }

    .card {
      background: var(--bg-card);
      border-radius: var(--radius-card);
      padding: 32px 32px 26px 32px;
      box-shadow: var(--shadow-soft);
      border: 1px solid var(--border-soft);
      backdrop-filter: blur(20px);
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 18px;
    }

    .pill {
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: .16em;
      color: var(--accent);
      background: var(--badge-bg);
      border-radius: 999px;
      padding: 6px 14px;
      border: 1px solid rgba(34,197,94,0.3);
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .pill-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: var(--accent);
      box-shadow: 0 0 0 6px var(--accent-soft);
    }

    h1 {
      font-size: clamp(24px, 3vw, 30px);
      font-weight: 700;
      margin-bottom: 6px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .status-icon {
      width: 22px;
      height: 22px;
      border-radius: 999px;
      background: var(--accent-soft);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--accent-strong);
      font-size: 15px;
    }

    .subtitle {
      font-size: 15px;
      color: var(--text-soft);
      line-height: 1.6;
      max-width: 620px;
    }

    .grid {
      display: grid;
      grid-template-columns: minmax(0, 1.4fr) minmax(0, 1.1fr);
      gap: 24px;
      margin-top: 26px;
    }

    @media (max-width: 760px) {
      .grid {
        grid-template-columns: minmax(0, 1fr);
      }
      .card {
        padding: 24px 20px 22px 20px;
      }
    }

    .section-title {
      font-size: 15px;
      font-weight: 600;
      margin-bottom: 10px;
    }

    .steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 14px;
      color: var(--text-soft);
    }

    .steps li {
      display: flex;
      gap: 8px;
      align-items: flex-start;
    }

    .steps li::before {
      content: "•";
      color: var(--accent-strong);
      font-size: 20px;
      line-height: 1;
      margin-top: -2px;
    }

    .tag-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 14px;
    }

    .tag {
      font-size: 12px;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid rgba(148, 163, 184, 0.4);
      background: rgba(15, 23, 42, 0.9);
      color: var(--text-soft);
    }

    .cta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 18px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 9px 16px;
      border-radius: 999px;
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.15s ease-out;
    }

    .btn-primary {
      background: linear-gradient(135deg, #22c55e, #4ade80);
      color: #020617;
      box-shadow: 0 14px 32px rgba(34, 197, 94, 0.4);
    }

    .btn-primary:hover {
      transform: translateY(-1px);
      box-shadow: 0 18px 40px rgba(34, 197, 94, 0.55);
    }

    .btn-ghost {
      background: rgba(15, 23, 42, 0.9);
      color: var(--text-main);
      border-color: rgba(148, 163, 184, 0.5);
    }

    .btn-ghost:hover {
      background: rgba(30, 64, 175, 0.25);
      border-color: rgba(129, 140, 248, 0.8);
    }

    .btn-icon {
      font-size: 17px;
    }

    .env-card {
      background: radial-gradient(circle at top left,
        rgba(56,189,248,0.18),
        rgba(15,23,42,0.98));
      border-radius: 18px;
      padding: 16px 16px 14px;
      border: 1px solid rgba(148,163,184,0.4);
      font-size: 13px;
    }

    .env-title {
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 6px;
    }

    .env-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 4px;
      color: var(--text-soft);
    }

    .env-ok {
      color: var(--accent-strong);
      font-weight: 500;
    }

    .footer {
      margin-top: 22px;
      font-size: 12px;
      color: var(--text-soft);
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      justify-content: space-between;
      opacity: 0.85;
    }

    .footer span {
      white-space: nowrap;
    }

    .mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
      font-size: 12px;
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      <div class="card-header">
        <div>
          <div class="pill">
            <span class="pill-dot"></span>
            <span>SPYPS SERVER IST BEREIT</span>
          </div>
          <h1>
            Dein One-Click Deployment läuft
            <span class="status-icon">✔</span>
          </h1>
          <p class="subtitle">
            Der Basis-Server wurde erfolgreich installiert. Ab jetzt kannst du
            neue Projekte in wenigen Schritten deployen – ohne jedes Mal den
            ganzen Server neu aufzusetzen.
          </p>
        </div>
      </div>

      <div class="grid">
        <!-- Linke Spalte: nächste Schritte -->
        <div>
          <div class="section-title">Nächste Schritte</div>
          <ul class="steps">
            <li>
              Neues Projekt nach
              <span class="mono">/var/www/dein-projekt</span>
              hochladen (z.&nbsp;B. per Git oder SFTP).
            </li>
            <li>
              Projekt mit
              <span class="mono">pm2 start</span> oder
              <span class="mono">pm2 restart</span>
              starten und überwachen.
            </li>
            <li>
              Später: eigene Domains &amp; HTTPS pro Projekt
              über Nginx + Let’s Encrypt konfigurieren.
            </li>
          </ul>

          <div class="cta-row">
            <a id="app-link" class="btn btn-primary" href="#">
              <span class="btn-icon">🚀</span>
              Demo-App öffnen
            </a>
            <a href="https://pm2.keymetrics.io/" target="_blank" rel="noreferrer" class="btn btn-ghost">
              <span class="btn-icon">📊</span>
              PM2&nbsp;Dokumentation
            </a>
          </div>

          <div class="tag-row">
            <span class="tag">Node.js + PM2</span>
            <span class="tag">Nginx Reverse Proxy</span>
            <span class="tag">IP-basiertes Setup</span>
            <span class="tag">Bereit für SPYPS Agents</span>
          </div>
        </div>

        <!-- Rechte Spalte: System-Status -->
        <div>
          <div class="section-title">Server-Überblick</div>
          <div class="env-card">
            <div class="env-title">Aktive Komponenten</div>
            <ul class="env-list">
              <li><span class="env-ok">●</span> Landing: <span class="mono">/var/www/spyps/index.js</span></li>
              <li><span class="env-ok">●</span> Demo-App: erreichbar unter <span class="mono">/app</span></li>
              <li><span class="env-ok">●</span> Nginx: leitet Anfragen an Port 3000 &amp; 4000 weiter</li>
              <li><span class="env-ok">●</span> PM2: Prozesse <span class="mono">spyps</span> &amp; <span class="mono">spyps-app</span></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer">
        <span>Aktueller Port: <span class="mono">3000</span></span>
        <span>Datei: <span class="mono">/var/www/spyps/index.js</span></span>
      </div>
    </div>
  </div>

  <script>
    // Links dynamisch an die aktuelle IP/Domain anpassen
    (function () {
      var base = window.location.origin;
      var appLink = document.getElementById("app-link");
      if (appLink) {
        appLink.href = base + "/app";
      }
    })();
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  // kleines Health-Check-Endpoint
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", app: "spyps-landing" }));
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(landingPage);
});

server.listen(PORT, () => {
  console.log("SPYPS Landing läuft auf Port", PORT);
});
