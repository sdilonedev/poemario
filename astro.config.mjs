import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Las páginas públicas se generan en el servidor (SSR) y se cachean en el CDN,
// así un poema nuevo aparece en ~1 minuto sin tener que volver a desplegar.
// Para Netlify, Cloudflare o Node, cambia el adaptador (ver README).
export default defineConfig({
  output: 'server',
  adapter: vercel(),
  // site: 'https://tu-dominio.com', // descomenta cuando tengas dominio
});
