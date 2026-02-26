import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('todo_access_token')?.value;
  const { pathname } = req.nextUrl;

  const isTodosPath = pathname.startsWith('/todos');
  const isAuthPath = pathname.startsWith('/auth');

  if (isTodosPath && !token) {
    return NextResponse.redirect(new URL('/auth/login', req.url));
  }

  if (isAuthPath && token) {
    return NextResponse.redirect(new URL('/todos', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/todos/:path*', '/auth/:path*'],
};
