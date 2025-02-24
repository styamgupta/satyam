export const runtime = "nodejs"; // ✅ Edge se Node.js runtime pe shift
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers"; // Server-side cookies ke liye

const SECRET_KEY = process.env.JWT_SECRET; // Isko .env me rakho


export async function GET() {
    try {

        const cookieStore = await cookies();
        const token = cookieStore.get("token");
        if (!token) {
            return NextResponse.json(
                { authenticated:false },
                { status: 200 }
            );
        }

        // ✅ Token verify karo
       const verify= jwt.verify(token.value, SECRET_KEY);

        return NextResponse.json(
            {authenticated:true },
            { status: 200 }
        );

    } catch (error) {
        console.error("JWT Error:", error);

        // ✅ Token expire hone par cookie clear karo
        const response = NextResponse.json(
            { authenticated: false, error: "session expired login again" },
            { status: 401 }
        );

        response.cookies.set("token", "", { maxAge: 0, path: "/" }); // Clear token cookie
        return response;
    }
}
