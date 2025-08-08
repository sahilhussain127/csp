import { NextResponse } from "next/server";

export function middleware(request) {
  // Generate a cryptographically secure nonce
  const array = new Uint8Array(16);
  globalThis.crypto.getRandomValues(array);
  const nonce = Buffer.from(array).toString("base64");

  // Check if we're in development mode
  const isDev = process.env.NODE_ENV === "development";

  // Define the CSP header dynamically
  const csp = [
    `default-src 'self'`,
    `script-src 'self' 'nonce-${nonce}'${isDev ? " 'unsafe-eval'" : ""}`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data:`,
    `connect-src 'self'`,
    `font-src 'self'`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
  ].join("; ");

  // Create response and set headers
  const response = NextResponse.next();
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("x-nonce", nonce); // Pass nonce to _document and pages

  return response;
}
