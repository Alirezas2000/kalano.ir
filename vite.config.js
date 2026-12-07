import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
// برای GitHub Pages با نام ریپازیتوری kalano.ir
export default defineConfig({ plugins: [react(), tailwindcss()], base: '/kalano.ir/' });
