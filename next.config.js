/** @type {import('next').NextConfig} */

module.exports = {
  /*async rewrites() {
    return [
      {
        source: "/api/layout/apply_layout",
        destination: "http://127.0.0.1:9000/api/layout/apply_layout"
      },
      {
        source: "/auth",
        destination: "http://127.0.0.1:9000/auth"
      }
    ];
  },*/
  //output: 'export'
};

const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // if you use next/image
  },
};

module.exports = nextConfig;

