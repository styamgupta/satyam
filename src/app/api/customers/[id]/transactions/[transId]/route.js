// app/api/customers/[customerId]/transactions/[transId]/route.js
import { NextResponse } from 'next/server';
import { dbconnect } from '@/lib/connectdb';
import Customer from '@/models/Customer';

export async function PUT(request, context) {
  try {
    await dbconnect();
    const params = await context.params;
    const { id, transId } = params; // Destructure both IDs
    const body = await request.json();

    // Find and update specific transaction
    const customer = await Customer.findById(id);
    if (!customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
    }

    const transactionIndex = customer.transactions.findIndex(t => t._id.toString() === transId);
    if (transactionIndex === -1) {
      return NextResponse.json({ error: 'Transaction not found' }, { status: 404 });
    }

    // Update the transaction
    customer.transactions[transactionIndex] = {
      ...customer.transactions[transactionIndex],
      ...body,
      updatedAt: new Date() // Optional: Track update time
    };

    await customer.save();
    console.log(`✅ Updated transaction ${transId}`);
    return NextResponse.json(customer.transactions[transactionIndex]);

  } catch (error) {
    console.error("💥 PUT Transaction Error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(request, context) {
  try {
    await dbconnect();
    const params = await context.params;
    const { id, transId } = params;

    const customer = await Customer.findByIdAndUpdate(
      id,
      { $pull: { transactions: { _id: transId } } },
      { new: true }
    );

    if (!customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
    }

    console.log(`✅ Deleted transaction ${transId}`);
    return NextResponse.json({ message: 'Transaction deleted successfully' });

  } catch (error) {
    console.error("💥 DELETE Transaction Error:", error.message);
    return NextResponse.json({ error: 'Failed to delete transaction' }, { status: 500 });
  }
}