import path from 'path';
import react from '@vitejs/plugin-react';
import checker from 'vite-plugin-checker';
import stylelint from 'vite-plugin-stylelint';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        checker({ typescript: true }),
        stylelint({
            include: ['src/**/*.{css,scss}'],
            exclude: ['node_modules', 'dist'],
        }),
        tailwindcss(),
    ],
    base: './',
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
});
