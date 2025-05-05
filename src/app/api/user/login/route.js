export const runtime = "nodejs"; // ✅ Edge se Node.js runtime pe shift
import { NextResponse } from "next/server";
import {dbconnect} from "@/lib/connectdb";
import UserModel from '@/models/user'
import bcrypt from "bcrypt";
import { SignJWT } from "jose"; // Use jose for JWT
import { cookies } from "next/headers"; // Server-side cookies ke liye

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
    const secret = new TextEncoder().encode(process.env.JWT_SECRET); // Encode the secret key
    const token = await new SignJWT({ email, password })
      .setProtectedHeader({ alg: "HS256" }) // Use HMAC SHA-256 algorithm
      .setExpirationTime("8d") // Token expires in 8 days
      .sign(secret); // Sign the token with the secret key

    // ✅ Secure Cookie Me Token Store Karo
    cookies().set("token", token, {
      httpOnly: true, // JavaScript access nahi kar sakta
      secure: true, // Sirf HTTPS pe kaam karega
      sameSite: "strict", // CSRF attack prevent karega
      maxAge: 365 * 24 * 60 * 60, // 365 days in seconds
    });

    return NextResponse.json(
      { message: "Login successful", token },
      { status: 200 }
    );

  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}