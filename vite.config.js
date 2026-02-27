// B"H
/**
 * @file vite.config.js
 * @brief A humble guide for the development server, ensuring the modular light reaches the browser correctly.
 */
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 3000,
    open: true,
  },
  resolve: {
    extensions: ['.js', '.json'],
  },
  // Ensure that SPA routing doesn't serve index.html for missing .js files
  appType: 'custom'
});