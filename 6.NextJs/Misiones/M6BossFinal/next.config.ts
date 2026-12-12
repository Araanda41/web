import type { NextConfig } from "next";

// quito cacheComponents y partialPrefetching que pone el asistente por defecto
// porque con ellos no se puede leer params ni hacer fetch fuera de un Suspense (lo avisa el tema 6)
const nextConfig: NextConfig = {
    // tailwind v4 se engancha a turbopack con su loader, no hay postcss.config ni tailwind.config
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css"
            }
        }
    }
};

export default nextConfig;
