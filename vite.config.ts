import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import checker from 'vite-plugin-checker';
import { routeValidatorPlugin } from './scripts/route-validator.mjs';

export default defineConfig({
  plugins: [
    vue(),
    routeValidatorPlugin(),
    checker({
      vueTsc: {
        tsconfigPath: './tsconfig.vue-tsc.json',
      },
    }),
  ],
  server: {
    host: true,
    port: 5173,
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
