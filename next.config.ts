import type { NextConfig } from "next";
const nextConfig:NextConfig={experimental:{cpus:2},poweredByHeader:false,
  // The public site serves this demo at pixelaisolutions.com/document-ai/ through a pass-through that strips the prefix.
  assetPrefix:'/document-ai'};
export default nextConfig;
