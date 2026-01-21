export const config = {
  matcher: ['/((?!assets|favicon.ico|robots.txt|sitemap.xml).*)'],
  runtime: 'nodejs',
};

function unauthorized() {
  return new Response('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Protected"' },
  });
}

export default function middleware(request) {
  const user = process.env.BASIC_AUTH_USER;
  const pass = process.env.BASIC_AUTH_PASS;

  // 没配环境变量就放行，避免把自己锁死
  if (!user || !pass) return;

  const auth = request.headers.get('authorization');
  if (!auth) return unauthorized();

  const [scheme, encoded] = auth.split(' ');
  if (scheme !== 'Basic' || !encoded) return unauthorized();

  const decoded = Buffer.from(encoded, 'base64').toString('utf8');
  const [u, p] = decoded.split(':');

  if (u === user && p === pass) return; // 放行
  return unauthorized();
}


