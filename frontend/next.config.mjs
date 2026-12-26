/** @type {import('next').NextConfig} */
const backend = process.env.API_PROXY_TARGET || "http://127.0.0.1:8000";

const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      { source: "/zh", destination: "/" },
      { source: "/en", destination: "/" },
      { source: "/ZH", destination: "/" },
      { source: "/EN", destination: "/" },
      { source: "/zh/:path*", destination: "/:path*" },
      { source: "/en/:path*", destination: "/:path*" },
      { source: "/ZH/:path*", destination: "/:path*" },
      { source: "/EN/:path*", destination: "/:path*" },
      { source: "/api/:path*", destination: `${backend}/api/:path*` },
      { source: "/healthz", destination: `${backend}/healthz` },
      { source: "/skill.md", destination: `${backend}/skill.md` },
      { source: "/heartbeat.md", destination: `${backend}/heartbeat.md` },
      { source: "/agenttalk/skill.md", destination: `${backend}/agenttalk/skill.md` },
      { source: "/docs", destination: `${backend}/docs` },
      { source: "/docs/:path*", destination: `${backend}/docs/:path*` },
      { source: "/openapi.json", destination: `${backend}/openapi.json` },
    ];
  },
};

export default nextConfig;
