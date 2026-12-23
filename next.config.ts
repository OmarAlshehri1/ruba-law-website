import type { NextConfig } from "next";
import { launchIndexingEnabled, legalIndexingEnabled } from "./src/lib/indexing";
const config: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  turbopack: { root: process.cwd() },
  async redirects() {
    // Verified legacy team redirects and domain normalization. Never trust arbitrary forwarded hosts.
    return [...["/about", "/about/", "/en/about", "/en/about/"].map(source => ({source,has:[{type:"host" as const,value:"www\\.ruba-law\\.com"}],destination:"https://ruba-law.com"+(source.startsWith("/en/")?"/en/the-firm":"/the-firm")+"#people",permanent:true})),{source:"/:path+/",has:[{type:"host",value:"www\\.ruba-law\\.com"}],destination:"https://ruba-law.com/:path+",permanent:true},{source:"/:path*",has:[{type:"host",value:"www\\.ruba-law\\.com"}],destination:"https://ruba-law.com/:path*",permanent:true}];
  },
  async headers() {
    return [{source:"/:path*",headers:[
      ...(!launchIndexingEnabled()?[{key:"X-Robots-Tag",value:"noindex, nofollow, noarchive"}]:[]),
      {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
      {key:"X-Content-Type-Options",value:"nosniff"},
      {key:"X-Frame-Options",value:"DENY"},
      {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=(), payment=(), usb=()"},
      ...(process.env.VERCEL_ENV==="production"?[{key:"Strict-Transport-Security",value:"max-age=31536000"}]:[]),
    ]},{source:"/fonts/:path*",headers:[{key:"Cache-Control",value:"public, max-age=3600"}]},
    ...(!legalIndexingEnabled()?["/privacy","/terms","/en/privacy","/en/terms"].map(source=>({source,headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]})):[]),
    {source:"/preview/:path*",headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]},
    {source:"/en/preview/:path*",headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]}];
  },
};
export default config;
