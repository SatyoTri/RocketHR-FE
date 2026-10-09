import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': '/src',
      '@global': '/src/components/~global',
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler', // atau 'modern'
        silenceDeprecations: ['if-function', 'import', 'global-builtin'],
      },
    },
  },
});
