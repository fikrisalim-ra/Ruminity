import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base: './' memastikan semua aset lokal (foto, PDF invoice, bukti transfer)
// tetap jalan mulus di GitHub Pages (subpath /Ruminity/)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
