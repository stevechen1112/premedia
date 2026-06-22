module.exports = {
  apps: [
    {
      name: 'premedia-api',
      cwd: '/opt/premedia/backend',
      script: 'src/server.js',
      instances: 1,
      autorestart: true,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
        SITE_URL: 'https://premierbiz.com.tw',
        FRONTEND_INDEX: '/opt/premedia/frontend/dist/index.html',
      },
    },
  ],
};
