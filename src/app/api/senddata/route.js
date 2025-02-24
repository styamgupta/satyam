export const runtime = "nodejs"; // ✅ Edge se Node.js runtime pe shift
// app/api/senddata/route.js
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/connectdb';
import InOut from '@/models/InOut';
import UserModel from '@/models/user';

export async function POST(request) {
  try {
    const { email, type, amount } = await request.json();

    // Validate input
    if (!email || !type || typeof amount !== 'number' || amount <= 0) {
      return NextResponse.json(
        { error: 'Email, Type, and a positive Amount are required' },
        { status: 400 }
      );
    }

    await dbConnect();

    // Check if user exists
    const user = await UserModel.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Create and save the new InOut record
    const newInOut = new InOut({
      email,
      type,
      amount,
    });

    const savedInOut = await newInOut.save();

    // Return the saved record with a 201 status code
    return NextResponse.json(savedInOut, { status: 201 });
  } catch (error) {
    console.error('Error saving data:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}