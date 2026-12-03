import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader:false,
  async headers() {
    return [
      {source:"/:path*",headers:[
        {key:"X-Content-Type-Options",value:"nosniff"},
        {key:"X-Frame-Options",value:"DENY"},
        {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
      ]},
      {source:"/_next/:path*",headers:[
        {key:"Content-Security-Policy",value:"connect-src 'self'; worker-src 'none'; script-src 'self' 'wasm-unsafe-eval'" + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "")},
      ]},
    ];
  },
};
export default config;