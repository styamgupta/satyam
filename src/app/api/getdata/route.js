import { NextResponse } from 'next/server';
import InOut from '@/models/InOut';
import dbconnect from '@/lib/connectdb';

export async function GET(request) {

    try {
      await dbconnect()
      const data = await InOut.find()
      return NextResponse.json(data, { status: 201 });
    } catch (error) {
      console.error('Error fetching data:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
}



