const path = require("node:path");
const fs = require("node:fs");
const express = require("express");
const packageJson = require("./package.json");

const PORT = Number(process.env.SPYPS_APP_PORT || process.env.PORT) || 4000;
const app = express();
const serverStartedAt = Date.now();

const appMarkupPath = path.join(__dirname, "app.html");
let appMarkup = "<!doctype html><body><h1>SPYPS App nicht verfügbar</h1></body></html>";

try {
  appMarkup = fs.readFileSync(appMarkupPath, "utf8");
} catch (error) {
  console.error("App-Markup konnte nicht geladen werden:", error);
}

app.disable("x-powered-by");

app.use((req, res, next) => {
  res.set({
    "Content-Security-Policy":
      "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; frame-ancestors 'none'",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Permissions-Policy": "camera=(), geolocation=(), microphone=()",
    "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload"
  });
  next();
});

app.get("/health", (_req, res) => {
  const payload = {
    status: "ok",
    app: "spyps-app",
    version: packageJson.version ?? "dev",
    uptimeSeconds: Math.round((Date.now() - serverStartedAt) / 1000),
    timestamp: new Date().toISOString()
  };

  res.set({
    "Cache-Control": "no-store, max-age=0",
    "Content-Type": "application/json"
  });
  res.send(payload);
});

app.get("/", (_req, res) => {
  res.set({
    "Cache-Control": "no-store, max-age=0",
    "Content-Type": "text/html; charset=utf-8"
  });
  res.send(appMarkup);
});

app.listen(PORT, () => {
  console.log(`SPYPS App läuft auf Port ${PORT}`);
});
