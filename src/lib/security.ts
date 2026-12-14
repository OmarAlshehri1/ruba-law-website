export function contentSecurityPolicy(nonce: string, development = false, https = false): string {
  return ["default-src 'self'",`script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${development ? " 'unsafe-eval'" : ""}`,"script-src-attr 'none'","style-src 'self' 'unsafe-inline'","img-src 'self' data: blob:","font-src 'self'","connect-src 'self'"+(development ? " ws: wss:" : ""),"media-src 'self'","object-src 'none'","base-uri 'none'","form-action 'none'","frame-ancestors 'none'","frame-src 'none'","worker-src 'self' blob:",...(https?["upgrade-insecure-requests"]:[])].join('; ');
}
