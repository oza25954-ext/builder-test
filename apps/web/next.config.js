/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@pegasus/design-system",
    "@pegasus/domain-booking",
    "@pegasus/domain-profile",
  ],
};

export default nextConfig;
