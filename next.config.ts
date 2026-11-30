import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
    ],
  },
  // Temporary (307) so these can change later without browsers caching them.
  redirects() {
    return [
      // About and contact now live as sections on the homepage.
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/contact-1", destination: "/#contact", permanent: false },
      { source: "/reel", destination: "/", permanent: false },
      { source: "/narrative", destination: "/short-films", permanent: true },
      // Old links to the redesign previews.
      { source: "/concepts/1", destination: "/", permanent: false },
      { source: "/concepts/1/:slug", destination: "/:slug", permanent: false },
      { source: "/concepts/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
