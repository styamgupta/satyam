// app/api/customers/route.js
import { NextResponse } from 'next/server';
import { dbconnect } from '@/lib/connectdb'; // Your connectdb.js
import Customer from '@/models/Customer';    // Only once!

export async function GET(request) {
  try {
    await dbconnect();
    const email = request.nextUrl.searchParams.get('email');
    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 });
    }

    const customers = await Customer.find({ createdBy: email }).sort({ createdAt: -1 }).lean(); // .lean() for speed
    return NextResponse.json(customers);

  } catch (error) {
    console.error("💥 API GET Error:", error.message); // Detailed log
    return NextResponse.json({ error: 'Failed to fetch customers: ' + error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await dbconnect();

    const body = await request.json();
    const customer = new Customer({ ...body, transactions: [] });
    await customer.save();
    return NextResponse.json(customer, { status: 201 });

  } catch (error) {
    console.error("💥 API POST Error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}



export async function DELETE(request) {  // ✅ DELETE for customer removal
  try {
    const id = request.nextUrl.searchParams.get('id');
    await dbconnect();

    const customer = await Customer.findByIdAndDelete(id);

    if (!customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Customer deleted successfully' });

  } catch (error) {
    console.error("💥 DELETE Customer Error:", error.message);
    return NextResponse.json({ error: 'Failed to delete customer' }, { status: 500 });
  }
}


