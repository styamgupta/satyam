export const runtime = "nodejs"; 
import { NextResponse } from "next/server";
import { dbconnect } from "@/lib/connectdb";
import UserModel from '@/models/user';
import bcrypt from "bcrypt";
import { SignJWT } from "jose"; 

export async function POST(request) {
  await dbconnect();

  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Find user by email
    const user = await UserModel.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 400 }
      );
    }

    // If user exists, compare passwords for login
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // ✅ JWT Token Generate Karo using jose
    const secret = new TextEncoder().encode(process.env.JWT_SECRET); 
    const token = await new SignJWT({ userId: user._id, email: user.email }) // Payload mein userId add karna behtar hai
      .setProtectedHeader({ alg: "HS256" }) 
      .setExpirationTime("8d") 
      .sign(secret); 

    // ✅ Secure Cookie Set Karo using NextResponse
    const response = NextResponse.json(  // Create response first
      { message: "Login successful", token },
      { status: 200 }
    );

    response.cookies.set("token", token, { 
      httpOnly: true, 
      secure: process.env.NODE_ENV === 'production',  // Dev mein false (localhost HTTPS nahi)
      sameSite: "strict", 
      maxAge: 8 * 24 * 60 * 60,  // 8 days (match JWT expiry)
    });

    return response;  // Return the modified response

  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}