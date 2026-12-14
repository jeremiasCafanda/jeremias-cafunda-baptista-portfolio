/** @type {import('next').NextConfig} */

// GitHub Pages project site is served from a sub-path
// (https://<user>.github.io/<repo>/), so assets must be prefixed accordingly.
// Local dev and any non-Pages host run at the root, so basePath stays empty.
const isPages = process.env.DEPLOY_TARGET === "github-pages";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath: isPages ? "/jeremias-cafunda-baptista-portfolio" : "",
  images: { unoptimized: true },
};

export default nextConfig;
