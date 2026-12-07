import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** @type {import("next").NextConfig} */
const nextConfig = {
  outputFileTracingRoot: path.resolve(__dirname),
  // Single-page portfolio: route all paths to public/index.html
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        { source: "/about", destination: "/index.html" },
        { source: "/about/", destination: "/index.html" },
        { source: "/projects", destination: "/index.html" },
        { source: "/projects/:path*", destination: "/index.html" },
        { source: "/article", destination: "/index.html" },
        { source: "/article/:path*", destination: "/index.html" },
        { source: "/contact", destination: "/index.html" },
        { source: "/contact/", destination: "/index.html" },
      ],
    }
  },
}

export default nextConfig
