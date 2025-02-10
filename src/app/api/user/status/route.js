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
        console.error("Error:", error);
        return NextResponse.json(
            { error: "Invalid or expired token" },
            { status: 401 }
        );
    }
}
