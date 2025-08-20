import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",  // export static files for Electron
  distDir: "out",    // put build into /out
};

export default nextConfig;
