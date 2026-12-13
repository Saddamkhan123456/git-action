import { defineConfig } from "vite"
import path from "path"

export default defineConfig({
    plugins: [],
    server: {
        port: 3000
    },
    build: {
        outDir: "build"
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    }

})