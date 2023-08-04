/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  async rewrites() {
    return [
      {
        source: '/graphql',
        destination: '/proxy', // Usando o nome da rota definida no arquivo proxy.ts
      },
    ];
  },
  env: {
    SITE_TITLE: 'Kayque Prado',
    // API_URL: 'http://localhost:3333',
    API_URL: 'https://backend-portfolio-v3-production.up.railway.app',
  },
}

module.exports = nextConfig
