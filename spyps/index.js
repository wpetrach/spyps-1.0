const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const packageJson = require("./package.json");

const PORT = Number(process.env.SPYPS_PORT || process.env.PORT) || 3000;
const serverStartedAt = Date.now();
const landingFile = path.join(__dirname, "landing.html");

function readLandingMarkup() {
  try {
    return fs.readFileSync(landingFile, "utf8");
  } catch (error) {
    console.error("Landing-Markup konnte nicht gelesen werden:", error);
    return "<!doctype html><body><h1>Landing nicht verfügbar</h1></body></html>";
  }
}

function getAppBaseUrl() {
  if (process.env.SPYPS_APP_URL) {
    return process.env.SPYPS_APP_URL;
  }

  if (process.env.SPYPS_APP_PORT) {
    return `http://localhost:${process.env.SPYPS_APP_PORT}`;
  }

  return "/app";
}

function getAppUrl(pathSuffix = "") {
  const base = getAppBaseUrl();
  if (!pathSuffix) {
    return base;
  }

  const normalizedBase = base.endsWith("/") ? base.slice(0, -1) : base;
  const normalizedPath = pathSuffix.startsWith("/") ? pathSuffix : `/${pathSuffix}`;

  return `${normalizedBase}${normalizedPath}`;
}

function injectAppLinks(html) {
  // Frontoffice/Client führen auf die Client-Ansicht, Backoffice/Agent auf die Agent-Ansicht.
  const replacements = {
    "__APP_BASE_URL__": getAppUrl(),
    "__APP_CLIENT_URL__": getAppUrl("/client"),
    "__APP_AGENT_URL__": getAppUrl("/agent")
  };

  return Object.entries(replacements).reduce(
    (output, [token, value]) => output.split(token).join(value),
    html
  );
}

const landingPage = injectAppLinks(readLandingMarkup());
const landingEtag = `"${createHash("sha1").update(landingPage).digest("hex")}"`;

const securityHeaders = {
  "Content-Security-Policy":
    "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; frame-ancestors 'none'",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), geolocation=(), microphone=()",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload"
};

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    const payload = {
      status: "ok",
      app: "spyps-landing",
      version: packageJson.version ?? "dev",
      uptimeSeconds: Math.round((Date.now() - serverStartedAt) / 1000),
      timestamp: new Date().toISOString()
    };

    res.writeHead(200, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store, max-age=0"
    });
    res.end(JSON.stringify(payload));
    return;
  }

  if (req.headers["if-none-match"] === landingEtag) {
    res.writeHead(304, { ETag: landingEtag });
    res.end();
    return;
  }

  res.writeHead(200, {
    ...securityHeaders,
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store, max-age=0",
    ETag: landingEtag
  });
  res.end(landingPage);
});

server.listen(PORT, () => {
  console.log(`SPYPS Landing läuft auf Port ${PORT}`);
});
