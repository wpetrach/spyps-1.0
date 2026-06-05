/**
 * PM2 — SPYPS auf einem Server (178.105.117.52)
 * Nur Frontend hier; Backend bleibt separater bestehender Prozess (Port 4000).
 */
module.exports = {
  apps: [
    {
      name: "spyps-frontend",
      cwd: "./frontend",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3000",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
