import { defineConfig, sessionDrivers } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
  },

  output: 'server',
  driver: sessionDrivers.redis({
    url: 'redis://127.0.0.1:6379'
  }),
  adapter: node({
    mode: 'standalone'
  })
});