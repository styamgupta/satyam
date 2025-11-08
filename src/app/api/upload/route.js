import InOut from "../../../models/InOut";
import { dbconnect } from "../../../lib/connectdb";
import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import fs from 'fs/promises';

// ✅ FIX 1: Next.js 14+ कॉन्फ़िगरेशन
export const maxDuration = 60; // इस API को 60 सेकंड तक रन करने की अनुमति दें

export async function POST(request) {

  try {
    // Connect to database first
    await dbconnect();

    // Parse form data
    const formData = await request.formData();
    const file = formData.get('file');
    const email = formData.get('email');
    const msg = formData.get('msg');

    // ... (बाकी सभी Validation Logic वही रहेगा) ...

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      );
    }
    // ... File Validation Logic ...

    // File size validation (5MB limit)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File size exceeds 5MB limit' },
        { status: 400 }
      );
    }

    // Basic file type validation
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Only JPEG, PNG, and PDF files are allowed' },
        { status: 400 }
      );
    }

    // Create upload directory
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    try {
      await fs.access(uploadDir);
    } catch {
      await fs.mkdir(uploadDir, { recursive: true });
    }

    // Generate unique filename with original extension
    const ext = file.name.split('.').pop();
    const filename = `${uuidv4()}.${ext}`;
    const filePath = path.join(uploadDir, filename);

    // Save file in chunks for better memory efficiency
    const fileBuffer = await file.arrayBuffer();
    await fs.writeFile(filePath, Buffer.from(fileBuffer));

    // Save to database
    const newEntry = await InOut.create({
      email: email.trim(),
      msg: msg ? msg.toString().trim() : '',
      fileName: file.name,
      filePath: `/uploads/${filename}`,
      fileSize: file.size,
      fileType: file.type,
    });

    // Simplified response
    return NextResponse.json({
      success: true,
      id: newEntry._id,
      fileName: newEntry.fileName,
      fileUrl: newEntry.filePath,
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}