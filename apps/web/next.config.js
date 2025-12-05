/* eslint-env node */
/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@pegasus/design-system",
    "@pegasus/domain-booking",
    "@pegasus/domain-profile",
  ],
  ...(process.env.NEXTJS_STANDALONE === "true" && { output: "standalone" }),
};
export default nextConfig;
