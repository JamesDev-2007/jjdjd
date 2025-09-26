// vite.config.ts
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), ''); // Use process.cwd() for Vercel compatibility
    return {
      // --- FIX #1: Define the root of your application ---
      // This tells Vite that your index.html is inside the 'src' folder.
      root: 'src',

      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          // --- FIX #2: Update the alias to work with the new root ---
          // Since the root is now 'src', '@' should point to the 'src' directory.
          '@': path.resolve(__dirname, './src'),
        }
      },
      // --- FIX #3: Specify the output directory for the build ---
      // This ensures the final files are placed in a 'dist' folder at the top level.
      build: {
        outDir: '../dist'
      }
    };
});