import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose'; 

// SECRET_KEY को फ़ाइल के टॉप पर परिभाषित करें
const SECRET_KEY = new TextEncoder().encode(process.env.JWT_SECRET);

// Middleware function (rename to 'proxy' if using proxy.js)
export async function middleware(req) {
  // 🎯 FIX: req.cookies का उपयोग करें
  const tokenCookie = req.cookies.get('token'); 
  const token = tokenCookie?.value; // ✅ .value access + null check

  const isProtectedPath = req.nextUrl.pathname.startsWith('/dashboard') || 
                          req.nextUrl.pathname.startsWith('/home') || 
                          req.nextUrl.pathname.startsWith('/udhari');

  const isAuthPath = req.nextUrl.pathname.startsWith('/login') || 
                     req.nextUrl.pathname.startsWith('/signup');

  // 1. यदि Token Missing है
  if (!token) {
    if (isProtectedPath) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
    // यदि Token नहीं है और यह Public path है, तो आगे बढ़ें
    return NextResponse.next();
  } 

  // 2. यदि Token मौजूद है
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY); // ✅ token.value used

    // यदि Token Valid है और User Login/Signup एक्सेस करने की कोशिश कर रहा है
    if (isAuthPath) {
      // Home Page पर Redirect करें (या जो भी आपका Protected Default Route हो)
      return NextResponse.redirect(new URL('/', req.url)); 
    }
    
    // Token valid है और Protected/Public Path है, तो आगे बढ़ें
    return NextResponse.next(); 

  } catch (error) {
    console.error('JWT Verification Error (Invalid/Expired Token):', error);

    // 3. यदि Token Invalid या Expired है, तो Redirect और Cookie Clear करें
    const response = NextResponse.redirect(new URL('/login', req.url));
    
    // Cookie Clear करें
    response.cookies.set('token', '', {
      maxAge: 0, 
      path: '/', 
      httpOnly: true, 
      secure: process.env.NODE_ENV === 'production',  // ✅ Dev mein false
      sameSite: 'strict', 
    });

    return response;
  }
}

export const config = {
  // यह matcher सही है और सभी रूट्स को कवर करता है सिवाय Static Files और APIs के।
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)'],
};