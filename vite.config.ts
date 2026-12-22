import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import checker from 'vite-plugin-checker';
import { routeValidatorPlugin } from './scripts/route-validator.mjs';

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    routeValidatorPlugin(),
    checker({
      vueTsc: {
        tsconfigPath: './tsconfig.vue-tsc.json',
      },
    }),
  ],
  server: {
    host: true,
    port: 3001,
    hmr: true,
  },
  resolve: {
    alias: {
      '@': '/src',
      '@global': '/src/components/~global',
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['if-function', 'import', 'global-builtin'],
      },
    },
  },
});
