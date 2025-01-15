// app/api/senddata/route.js
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/connectdb';
import InOut from '@/models/InOut';

export async function POST(request) {
  try {
    await dbConnect();
    const { name, type, amount, remarks } = await request.json();

    if (!type || typeof amount !== 'number') {
      return NextResponse.json(
        { error: 'Name, Type, and Amount are required' },
        { status: 400 }
      );
    }

    const newInOut = new InOut({
      name,
      type,
      amount,
      remarks,
    });

    const savedInOut = await newInOut.save();

    return NextResponse.json(savedInOut, { status: 201 });
  } catch (error) {
    console.error('Error saving data:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
