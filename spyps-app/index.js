const express = require("express");
const app = express();
const PORT = 4000;

const appPage = `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <title>SPYPS – Deine Agenten-Zentrale</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    * { box-sizing:border-box; margin:0; padding:0; }
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      min-height: 100vh;
      display:flex;
      justify-content:center;
      align-items:center;
      background: radial-gradient(circle at top, #151b2f 0, #050712 55%, #020308 100%);
      color:#e9edf7;
      padding:24px;
    }
    .shell {
      width:100%;
      max-width:1100px;
      background:rgba(11,16,40,0.96);
      border-radius:28px;
      padding:28px 30px 26px;
      box-shadow:0 26px 60px rgba(0,0,0,0.65);
      border:1px solid rgba(114,137,218,0.25);
      display:grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap:24px;
    }
    @media (max-width: 860px) {
      .shell { grid-template-columns: 1fr; }
    }
    .badge {
      font-size:11px;
      letter-spacing:.18em;
      text-transform:uppercase;
      color:#8ea4ff;
      margin-bottom:10px;
    }
    h1 {
      font-size:26px;
      line-height:1.25;
      margin-bottom:10px;
    }
    .subtitle {
      font-size:14px;
      color:#b5bdd6;
      margin-bottom:18px;
    }
    .tag-row {
      display:flex;
      flex-wrap:wrap;
      gap:8px;
      margin-bottom:18px;
    }
    .tag {
      font-size:11px;
      padding:4px 9px;
      border-radius:999px;
      border:1px solid rgba(139,160,255,0.4);
      color:#c6d0ff;
      background:rgba(34,45,100,0.5);
    }
    .section-title {
      font-size:12px;
      text-transform:uppercase;
      letter-spacing:.16em;
      color:#7f8bb6;
      margin-bottom:8px;
    }
    .list {
      display:flex;
      flex-direction:column;
      gap:8px;
      margin-bottom:4px;
    }
    .item {
      display:flex;
      justify-content:space-between;
      align-items:center;
      padding:9px 11px;
      background:rgba(18,25,62,0.95);
      border-radius:12px;
      border:1px solid rgba(72,90,180,0.55);
    }
    .item-main {
      display:flex;
      flex-direction:column;
      gap:2px;
    }
    .item-title {
      font-size:13px;
      font-weight:600;
    }
    .item-meta {
      font-size:11px;
      color:#9ba4c7;
    }
    .pill {
      font-size:11px;
      padding:3px 9px;
      border-radius:999px;
      background:#1e293b;
      color:#cbd5ff;
      border:1px solid rgba(148,163,255,0.6);
    }
    .col-right {
      background:rgba(10,16,44,0.95);
      border-radius:18px;
      border:1px solid rgba(70,94,200,0.5);
      padding:16px 16px 14px;
      display:flex;
      flex-direction:column;
      gap:16px;
    }
    .step {
      display:flex;
      gap:10px;
      align-items:flex-start;
    }
    .step-number {
      width:22px;
      height:22px;
      border-radius:999px;
      background:#1a244b;
      color:#dbe3ff;
      font-size:11px;
      display:flex;
      align-items:center;
      justify-content:center;
      border:1px solid rgba(148,163,255,0.7);
      flex-shrink:0;
      margin-top:2px;
    }
    .step-text strong {
      font-size:13px;
    }
    .step-text p {
      font-size:11px;
      color:#9ba4c7;
      margin-top:2px;
    }
    .cta-row {
      display:flex;
      flex-wrap:wrap;
      gap:10px;
      margin-top:8px;
    }
    .btn {
      border-radius:999px;
      padding:7px 13px;
      font-size:12px;
      border:none;
      cursor:pointer;
      display:inline-flex;
      align-items:center;
      gap:6px;
      text-decoration:none;
      transition:transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease;
    }
    .btn-primary {
      background:linear-gradient(135deg,#38bdf8,#6366f1);
      color:white;
      box-shadow:0 14px 30px rgba(56,189,248,0.45);
    }
    .btn-primary:hover { transform:translateY(-1px); }
    .btn-ghost {
      background:rgba(15,23,42,0.9);
      color:#e5e7ff;
      border:1px solid rgba(148,163,255,0.6);
    }
    footer {
      margin-top:10px;
      font-size:11px;
      color:#7b86b1;
      display:flex;
      justify-content:space-between;
      gap:12px;
      flex-wrap:wrap;
    }
    code {
      font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
      font-size:11px;
      background:rgba(15,23,42,0.85);
      padding:3px 6px;
      border-radius:6px;
      border:1px solid rgba(55,65,106,0.9);
      color:#c4d0ff;
    }
  </style>
</head>
<body>
  <main class="shell">
    <section>
      <div class="badge">SPYPS APP · BETA</div>
      <h1>Dein SPYPS&nbsp;Dashboard ist bereit 🚀</h1>
      <p class="subtitle">
        Hier steuerst du deine Agenten, Automatisierungen und Experimente – alles auf einem
        kompakten Board. Perfekt zum Testen, bevor es für Creator & Kunden live geht.
      </p>

      <div class="tag-row">
        <span class="tag">🔁 One-Click Deploy</span>
        <span class="tag">📦 Projekte unter <code>/var/www</code></span>
        <span class="tag">🧠 Agenten-Experimente</span>
      </div>

      <div style="margin-top:8px;">
        <div class="section-title">Deine Agenten (Demo)</div>
        <div class="list">
          <article class="item">
            <div class="item-main">
              <span class="item-title">Creator-Onboarding</span>
              <span class="item-meta">Checkliste + Automails für neue SPYPS-Creator</span>
            </div>
            <span class="pill">Status: Entwurf</span>
          </article>

          <article class="item">
            <div class="item-main">
              <span class="item-title">TikTok-Hook Generator</span>
              <span class="item-meta">Test-Agent für starke Hooks & Video-Angles</span>
            </div>
            <span class="pill">Status: Aktiv</span>
          </article>

          <article class="item">
            <div class="item-main">
              <span class="item-title">StrongAnt® B2B-Leadstub</span>
              <span class="item-meta">Rohkonzept – Verknüpfung mit SPYPS geplant</span>
            </div>
            <span class="pill">Status: Idee</span>
          </article>
        </div>
      </div>
    </section>

    <aside class="col-right">
      <div>
        <div class="section-title">Nächste Schritte</div>

        <div class="step">
          <div class="step-number">1</div>
          <div class="step-text">
            <strong>Eigenes Projekt hochladen</strong>
            <p>Code nach <code>/var/www/dein-projekt</code> kopieren (z.&nbsp;B. per Git oder SFTP).</p>
          </div>
        </div>

        <div class="step">
          <div class="step-number">2</div>
          <div class="step-text">
            <strong>Mit PM2 starten</strong>
            <p>Zum Projekt wechseln und mit <code>pm2 start index.js --name dein-projekt</code> starten.</p>
          </div>
        </div>

        <div class="step">
          <div class="step-number">3</div>
          <div class="step-text">
            <strong>Routing anpassen</strong>
            <p>Später kannst du weitere Routen wie <code>/creator</code> oder <code>/panel</code> hinzufügen.</p>
          </div>
        </div>
      </div>

      <div>
        <div class="section-title">Schnellzugriff</div>
        <div class="cta-row">
          <a class="btn btn-primary" href="/app">
            <span>Aktuelle Demo neu laden</span>
          </a>
          <a class="btn btn-ghost" href="/">
            <span>Zur Landingpage</span>
          </a>
        </div>
      </div>

      <footer>
        <span>SPYPS APP läuft auf Port&nbsp;<strong>4000</strong></span>
        <span>Datei: <code>/var/www/spyps-app/index.js</code></span>
      </footer>
    </aside>
  </main>
</body>
</html>`;

app.get("/", (req, res) => {
  res.send(appPage);
});

app.listen(PORT, () => {
  console.log("SPYPS App läuft auf Port", PORT);
});
