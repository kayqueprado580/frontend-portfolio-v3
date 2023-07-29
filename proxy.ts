// proxy.ts
import { createProxyMiddleware } from 'http-proxy-middleware';

// Configuração para o backend em localhost (NestJS)
const apiUrl = process.env.API_URL
const target = apiUrl; // URL do backend em localhost

const proxy = createProxyMiddleware({
  target,
  changeOrigin: true,
  secure: false, // Essa configuração permite suportar HTTPS e HTTP
});

export default proxy;