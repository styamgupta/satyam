export const runtime = "nodejs"; // ✅ Edge se Node.js runtime pe shift
import { NextResponse } from 'next/server';
import InOut from '@/models/InOut';
import dbconnect from '@/lib/connectdb';

export async function GET(req) {
  try {
    // Connect to the database
    await dbconnect();

    // Parse query parameters from the request URL
    const url = new URL(req.url);
    const date = url.searchParams.get('date'); // Extract the `date` query parameter

    let startOfDay, endOfDay;

    if (date) {
      // If a custom date is provided, calculate its range
      const parsedDate = new Date(date);
      startOfDay = new Date(parsedDate.setHours(0, 0, 0, 0));
      endOfDay = new Date(parsedDate.setHours(23, 59, 59, 999));
    } else {
      // Default to today's date
      const today = new Date();
      startOfDay = new Date(today.setHours(0, 0, 0, 0));
      endOfDay = new Date(today.setHours(23, 59, 59, 999));
    }

    // Query the database for documents within the date range
    const data = await InOut.find({
      time: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
    });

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
