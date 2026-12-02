/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  allowedDevOrigins: [
    '*.run.app',
    '*.asia-east1.run.app',
    'ais-dev-qa66lkwfqgmnnlajgtvsxd-601560230831.asia-east1.run.app',
    'ais-pre-qa66lkwfqgmnnlajgtvsxd-601560230831.asia-east1.run.app',
  ],
  images: {
    qualities: [75, 85],
  },
};

export default nextConfig;
