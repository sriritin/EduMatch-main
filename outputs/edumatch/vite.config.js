import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'EduMatch-main';
// Use a relative base by default so assets load correctly regardless of Pages hosting path.
// Allow overriding via VITE_BASE_PATH if a specific absolute base is required.
const base = process.env.VITE_BASE_PATH || './';

export default defineConfig({
  plugins: [react()],
  base,
  root: '.',
  build: {
    outDir: 'dist',
  },
});
