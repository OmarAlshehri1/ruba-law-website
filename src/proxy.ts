import { NextRequest, NextResponse } from "next/server";
import { contentSecurityPolicy } from "@/lib/security";
export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "");
  if (pathname === "/about" || pathname === "/en/about") {
    const target = new URL(request.url);
    target.pathname = pathname === "/about" ? "/the-firm" : "/en/the-firm";
    target.hash = "people";
    return NextResponse.redirect(target, 308);
  }
  if(request.nextUrl.pathname !== "/" && request.nextUrl.pathname.endsWith("/")){
    const target=new URL(request.url);target.pathname=target.pathname.replace(/\/+$/, "");
    return NextResponse.redirect(target,308);
  }
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const https = request.nextUrl.protocol === "https:";
  const csp = contentSecurityPolicy(nonce, process.env.NODE_ENV === "development", https);
  const headers = new Headers(request.headers);
  // Always replace caller-controlled values; framework and our scripts share this nonce.
  headers.set("x-nonce",nonce);headers.set("Content-Security-Policy",csp);
  const response = NextResponse.next({request:{headers}});
  response.headers.set("Content-Security-Policy",csp);
  response.headers.set("Cache-Control","private, no-store");
  return response;
}
export const config = {matcher:["/((?!_next/static|_next/image|favicon.ico|fonts/|brand/|concepts/|social/|robots.txt|sitemap.xml).*)"]};
