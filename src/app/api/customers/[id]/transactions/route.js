// app/api/customers/[id]/transactions/route.ts
import { NextResponse } from 'next/server';
import Customer from '@/models/Customer';
import { dbconnect } from '@/lib/connectdb';

export async function POST(request, { params }) {
  await dbconnect();
  try {
    const body = await request.json();
    const customer = await Customer.findByIdAndUpdate(
      params.id,
      { $push: { transactions: { ...body, date: new Date() } } },
      { new: true, runValidators: true }
    );
    if (!customer) return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
    return NextResponse.json(customer);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}