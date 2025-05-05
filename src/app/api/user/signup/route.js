export const runtime = "nodejs"; // ✅ Edge se Node.js runtime pe shift
import { NextResponse } from "next/server";
import UserModel from "@/models/user";
import {dbconnect} from '@/lib/connectdb';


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

    const user = await UserModel.findOne({email});
    if (user) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 400 }
      );
    }
    const newUser = new UserModel({
      email,
      password
    });

    await newUser.save();
    
    return NextResponse.json(
      { message: "User created successfully"},
      { status: 201 }
    );

  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}