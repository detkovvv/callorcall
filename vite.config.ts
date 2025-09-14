import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import checker from 'vite-plugin-checker';
import stylelint from 'vite-plugin-stylelint';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        checker({ typescript: true }),
        stylelint({
            include: ['src/**/*.{css,scss}'],
            exclude: ['node_modules', 'dist'],
        }),
    ],
    base: './',
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
});
