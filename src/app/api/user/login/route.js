export const runtime = "nodejs"; // ✅ Edge se Node.js runtime pe shift
import { NextResponse } from "next/server";
import dbConnect from "@/lib/connectdb";
import UserModel from "@/models/user";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'
import { cookies } from "next/headers"; // Server-side cookies ke liye


export async function POST(request) {
  await dbConnect();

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
        { error: "input valid data" },
        { status: 400 }
      );
    } else {
      // If user exists, compare passwords for login
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }
      // ✅ JWT Token Generate Karo
      const token = jwt.sign(
        { email,password},
        process.env.JWT_SECRET ,
        { expiresIn: "8d" } // 8 din ke liye valid
      );

      // ✅ Secure Cookie Me Token Store Karo
    await cookies().set("token", token, {
        httpOnly: true, // JavaScript access nahi kar sakta
        secure: true, // Sirf HTTPS pe kaam karega
        sameSite: "Strict", // CSRF attack prevent karega
        maxAge: 24*8 * 60 * 60 * 1000 // 1 din tak valid rahega
      });

      return NextResponse.json(
        { message: "Login successful", token },
        { status: 200 }
      );

    }
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}