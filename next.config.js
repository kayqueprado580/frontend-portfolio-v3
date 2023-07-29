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
    API_URL: 'http://localhost:3333',
  },
}

module.exports = nextConfig
