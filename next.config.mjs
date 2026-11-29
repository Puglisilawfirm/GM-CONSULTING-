/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async rewrites() {
    if (process.env.NODE_ENV === "development") return [];
    return {
      beforeFiles: [{
        source: "/",
        missing: [{ type: "header", key: "rsc" }],
        destination: "/gm-home.html",
      }],
    };
  },
  async headers() {
    return [{ source: "/", headers: [{ key: "Vary", value: "RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Url" }] }];
  },
};

export default nextConfig;
