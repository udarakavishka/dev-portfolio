import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    inlineCss: true,
  },
  async redirects() {
    return ["about", "projects", "research", "experience", "contact"].map((section) => ({
      source: `/${section}`,
      destination: `/#${section}`,
      permanent: true,
    }));
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // llms.txt contains non-ASCII characters (em dashes); declare the charset.
      { source: "/llms.txt", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] },
      // Social card images and the feed are fetched by crawlers but are not pages: keep them out of
      // Search Console's "Crawled - currently not indexed". Not blocked in robots.txt, since
      // Twitterbot obeys it and the cards would break.
      ...["/opengraph-image", "/twitter-image", "/blog/:slug/opengraph-image", "/rss.xml"].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      })),
    ];
  },
};

export default nextConfig;

initOpenNextCloudflareForDev();
