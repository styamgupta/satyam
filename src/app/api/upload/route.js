import InOut from "../../../models/InOut";
import { dbconnect } from "../../../lib/connectdb";
import { NextResponse } from 'next/server';
import { put } from '@vercel/blob'; // ✅ Vercel Blob

export const runtime = 'nodejs'; // For long uploads

export async function POST(request) {
  await dbconnect();

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const email = formData.get('email');
    const msg = formData.get('msg');

    if (!file || !email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'File and valid email required' }, { status: 400 });
    }

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Invalid file' }, { status: 400 });
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json({ error: 'File size exceeds 5MB' }, { status: 400 });
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Only JPEG, PNG, PDF allowed' }, { status: 400 });
    }

    // ✅ Upload to Vercel Blob (persistent, serverless-friendly)
    const blob = await put(file.name, file.stream(), {
      access: 'public', // Or 'private' if needed
    });

    // Save to DB with blob URL
    const newEntry = await InOut.create({
      email: email.trim(),
      msg: msg ? msg.toString().trim() : '',
      fileName: file.name,
      filePath: blob.url, // ✅ Blob URL (persistent)
      fileSize: file.size,
      fileType: file.type,
    });

    return NextResponse.json({
      success: true,
      id: newEntry._id,
      fileName: newEntry.fileName,
      fileUrl: blob.url, // Frontend ko yeh pass for download/view
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed: ' + error.message }, { status: 500 });
  }
}