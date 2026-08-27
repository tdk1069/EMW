import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mudletWeb from '@mudlet/mudlet-web/vite';

export default defineConfig({
    base: './',
    plugins: [mudletWeb(), react()],
});
