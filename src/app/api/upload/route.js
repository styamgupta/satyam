import InOut from "../../../models/InOut";
import { dbconnect } from "../../../lib/connectdb";
import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import fs from 'fs/promises';

// pages/api/upload.js
export const config = {
  api: {
    bodyParser: false, // Disable default bodyParser for file uploads
    responseLimit: '10mb',
  }
}

export async function POST(request) {
  try {
    // Connect to database first
    await dbconnect();

    // Parse form data
    const formData = await request.formData();
    const file = formData.get('file');
    const email = formData.get('email');
    const msg = formData.get('msg');
    console.log(formData);

    // Validate inputs
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    if (!file) {
      return NextResponse.json(
        { error: 'File is required' },
        { status: 400 }
      );
    }

    // File size validation (5MB limit)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File size exceeds 5MB limit' },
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

    // Generate unique filename
    const uniqueSuffix = uuidv4();
    const ext = path.extname(file.name);
    const filename = `${uniqueSuffix}${ext}`;
    const filePath = path.join(uploadDir, filename);

    // Save file
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(filePath, buffer);

    // Save to database
    const newEntry = await InOut.create({
      email,
      msg: msg || '',
      fileName: file.name,
      filePath: `/uploads/${filename}`,
      fileSize: file.size,
      fileType: file.type,
    });

    return NextResponse.json({
      success: true,
      data: {
        id: newEntry._id,
        fileName: newEntry.fileName,
        message: newEntry.msg,
        fileUrl: newEntry.filePath,
      },
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}
