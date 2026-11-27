import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Dùng cho hiệu ứng morph ảnh bìa dự án giữa trang chủ và trang chi tiết
    viewTransition: true,
  },
};

export default nextConfig;
