export const config = { matcher: "/admin/:path*" };
export function middleware(req: Request) {
  const pw = process.env.ADMIN_PASSWORD;
  if (pw && req.headers.get("authorization") === "Basic " + btoa("admin:" + pw)) return;
  return new Response("Sign in", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="admin"' } });
}
