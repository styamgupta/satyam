
import { NextResponse } from 'next/server'
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
const SECRET_KEY = process.env.JWT_SECRET; // Isko .env me rakho


export async function middleware(req) {
  // 'token' कुकी की जाँच करें
  const cookieStore = await cookies();
  const token = cookieStore.get("token");
  const url = req.URL;
  // यदि कुकी मौजूद नहीं है, तो उपयोगकर्ता को लॉगिन पृष्ठ पर रीडायरेक्ट करें
  if (!token) {
    if (req.nextUrl.pathname.startsWith('/dashboard') || req.nextUrl.pathname.startsWith('/home'))

      return NextResponse.redirect(new URL('/login', req.url));
      
  } else {
    if (req.nextUrl.pathname.startsWith('/login') || req.nextUrl.pathname.startsWith('/signup')) {
      return NextResponse.redirect(new URL('/', req.url));

    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)' ],
  runtime: 'nodejs', // Edge Runtime के बजाय Node.js Runtime का उपयोग करें

}