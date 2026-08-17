import react from '@vitejs/plugin-react-swc';
import path from "path";
import { defineConfig } from "vite";


export default defineConfig({
    plugins: [react()],
    build: {
        outDir: path.resolve(__dirname, "../client_packages/cef"),
        emptyOutDir: true,
        sourcemap: false,
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
});
