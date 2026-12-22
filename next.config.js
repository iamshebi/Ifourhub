/** @type {import("next").NextConfig} */
const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }];
module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() { return [{ source: "/admin", destination: "/admin.html" }]; },
  async redirects() { return [{ source: "/visit", destination: "/contact", permanent: true }, { source: "/5km", destination: "/free-doorstep", permanent: false }, { source: "/free", destination: "/free-doorstep", permanent: false }]; },
  async headers() {
    return [
      { source: "/catalog.json", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] },
      { source: "/products/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/admin", headers: [...noindex, { key: "X-Frame-Options", value: "DENY" }, { key: "Referrer-Policy", value: "same-origin" }] },
      { source: "/admin.html", headers: [...noindex, { key: "X-Frame-Options", value: "DENY" }] },
      { source: "/admin.(js|css)", headers: [{ key: "Cache-Control", value: "no-cache" }] },
      { source: "/api/:path*", headers: noindex },
    ];
  },
};
