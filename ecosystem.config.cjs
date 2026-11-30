// PM2 process file for the VPS: `pm2 startOrReload ecosystem.config.cjs`.
//
// Runs `next start` from the project folder, so the app reads `.env`,
// `public/` and `.next/static` where they already are. Editing `.env` needs
// only `pm2 restart moeezrehman`, never a rebuild or a copy.
module.exports = {
  apps: [
    {
      name: "moeezrehman",
      script: "node_modules/next/dist/bin/next",
      args: "start --hostname 127.0.0.1 --port 3000",
      cwd: __dirname,
      exec_mode: "fork",
      instances: 1,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
