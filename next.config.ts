/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true, // ข้ามการเช็ค Error ของ TS ระหว่าง Build
  },
  eslint: {
    ignoreDuringBuilds: true, // ข้ามการเช็ค Lint
  },
}

export default nextConfig