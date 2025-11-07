import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { jwtVerify } from 'jose'; // Use jose for JWT verification

// Use the built-in TextEncoder (no need to import from 'util')
const SECRET_KEY = new TextEncoder().encode(process.env.JWT_SECRET); // Encode the secret key

export async function middleware(req) {
  const cookieStore = await cookies();
  const token =  cookieStore.get('token');

  // If the token is missing, redirect to login for protected routes
  if (!token) {
    if (req.nextUrl.pathname.startsWith('/dashboard') || req.nextUrl.pathname.startsWith('/home') || req.nextUrl.pathname.startsWith('/udhari')) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  } else {
    try {
      // Verify the token using jose
      const { payload } = await jwtVerify(token.value, SECRET_KEY);

      // If the token is valid and the user tries to access login/signup, redirect to home
      if (req.nextUrl.pathname.startsWith('/login') || req.nextUrl.pathname.startsWith('/signup')) {
        return NextResponse.redirect(new URL('/', req.url));
      }
    } catch (error) {
      console.error('JWT Verification Error:', error);

      // If the token is invalid or expired, clear the cookie and redirect to login
      const response = NextResponse.redirect(new URL('/login', req.url));
      response.cookies.set('token', '', {
        maxAge: 0, // Expire immediately
        path: '/', // Ensure the cookie is cleared for all paths
        httpOnly: true, // Ensure the cookie is HTTP-only
        secure: process.env.NODE_ENV === 'production', // Enable in production (HTTPS only)
        sameSite: 'strict', // Prevent CSRF attacks
      });

      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)'],
};