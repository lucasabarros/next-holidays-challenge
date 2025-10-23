/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: "/feriados", destination: "/holidays" },
      { source: "/feriados/:slug", destination: "/holidays/:slug" },
      { source: "/tela-a", destination: "/screen-a" },
      { source: "/tela-b", destination: "/screen-b" },
      { source: "/tela-c", destination: "/screen-c" },
    ];
  },
};

module.exports = nextConfig;
