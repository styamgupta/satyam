// app/api/customers/[id]/route.ts
import { NextResponse } from 'next/server';
import Customer from '@/models/Customer';
import { dbconnect } from '@/lib/connectdb';

export async function GET(context) {
  await dbconnect();
  try {
    const params = await context.params; // Await Promise
    const id = params.id;
    const customer = await Customer.findById(id);
    if (!customer) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(customer);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

