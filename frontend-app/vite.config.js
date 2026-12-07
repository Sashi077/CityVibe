// Vite configuration — enables React support via the official plugin.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ 
  plugins: [react()] });