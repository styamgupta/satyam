export const runtime = "nodejs"; // ✅ Edge se Node.js runtime pe shift
import { NextResponse } from "next/server";
import { jwtVerify } from "jose"; // Use jose for Edge compatibility
import { cookies } from "next/headers"; // Server-side cookies ke liye

const SECRET_KEY = new TextEncoder().encode(process.env.JWT_SECRET); // Encode the secret key


export async function GET() {
    try {

        const cookieStore = await cookies();
        const token = cookieStore.get("token");
        if (!token) {
            return NextResponse.json(
                { authenticated: false },
                { status: 401 }
            );
        }

        // ✅ Verify the token
          // ✅ Verify the token using jose
          const { payload } = await jwtVerify(token.value, SECRET_KEY);

          // ✅ If the token is valid, return the authenticated response
          return NextResponse.json(
              { authenticated: true, data: payload },
              { status: 200 }
          );
    } catch (error) {
        console.error("JWT Error:", error);

        // ✅ Handle specific JWT errors
        let errorMessage = "An error occurred";
        if (error instanceof jwt.TokenExpiredError) {
            errorMessage = "Session expired. Please log in again.";
        } else if (error instanceof jwt.JsonWebTokenError) {
            errorMessage = "Invalid token. Please log in again.";
        }

        // ✅ Clear the token cookie if it's invalid or expired
        const response = NextResponse.json(
            { authenticated: false, error: errorMessage },
            { status: 401 }
        );

        response.cookies.set("token", "", {
            maxAge: 0, // Expire immediately
            path: "/", // Ensure the cookie is cleared for all paths
            httpOnly: true, // Ensure the cookie is HTTP-only
            secure: process.env.NODE_ENV === "production", // Enable in production (HTTPS only)
            sameSite: "strict", // Prevent CSRF attacks
        });

        return response;
    }
}
