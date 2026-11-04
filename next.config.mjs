import { withContentlayer } from "next-contentlayer2";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  experimental: {
    mdxRs: true,
  },
  turbopack: {},
  // Cutover: the blog moved into the marketing app at recoupable.dev/blog,
  // keeping every slug. These 301s preserve SEO authority + inbound links
  // to this standalone blog.
  async redirects() {
    return [
      {
        source: "/blog/:slug",
        destination: "https://recoupable.dev/blog/:slug",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "https://recoupable.dev/blog",
        permanent: true,
      },
      {
        source: "/",
        destination: "https://recoupable.dev/blog",
        permanent: true,
      },
    ];
  },
};

export default withContentlayer(nextConfig);
