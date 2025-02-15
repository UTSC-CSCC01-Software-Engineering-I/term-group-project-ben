import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export async function middleware(req: NextRequest) {
  const res = await fetch(new URL('/api/check-auth', req.url), {
    headers: { Cookie: cookies().toString() },
    credentials: 'include',
  });

  if (res.ok) {
    return NextResponse.next();
  } else {
    console.log(new URL('/api/check-auth', req.url).toString());
    console.log(new URL('/login', req.url).toString());
    return NextResponse.redirect(new URL('/login', req.url));
  }
}

// Apply to all pages except API routes and static assets
export const config = {
  matcher: ['/((?!api|login|register|_next|static|favicon.ico).*)'],
};
