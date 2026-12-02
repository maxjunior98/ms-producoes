/** @type {import('next').NextConfig} */
const nextConfig = {
  // Site estático: o build gera a pasta `out`, servida pelo Firebase Hosting.
  output: "export",
  // A otimização de imagens do Next depende de servidor; no export fica desligada.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
