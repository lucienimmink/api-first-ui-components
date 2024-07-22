import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig(() => {
  return {
    build: {
      lib: {
        entry: 'src/hello-world.ts',
        formats: [ 'es' ]
      },
      emptyOutDir: false
    },
  };
});
