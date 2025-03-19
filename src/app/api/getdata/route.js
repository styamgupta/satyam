export const runtime = "nodejs";
import { NextResponse } from 'next/server';
import InOut from '@/models/InOut';
import UserModel from '@/models/user'; // User model import karna zaroori hai
import dbconnect from '@/lib/connectdb';

export async function POST(req) {
  try {
    // Connect to the database
    await dbconnect();

    const { email } = await req.json();

    // Validate input
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Find user by email
    const user = await UserModel.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const pipeline = [
      {
        $match: {
          email: email // Dynamic email from request
        }
      },
      {
        $sort: {
          time: -1 // Latest entries first
        }
      },
      {
        $project: {
          _id: 1,
          email: 1,
          type: 1,
          amount: 1,
          time: 1
        }
      }
    ];

    const data = await InOut.aggregate(pipeline);
    return NextResponse.json(
      { success: true, data },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error in getting data:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}