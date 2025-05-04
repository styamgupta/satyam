// app/api/deleteActivity/route.js
import  InOut  from "@/models/InOut";
import {dbconnect } from "@/lib/connectdb";
import fs from 'fs/promises';
import path from 'path';

export async function POST(req) {
  await dbconnect();
  
  try {
    const { id } = await req.json();
    const activity = await InOut.findById(id);
    
    if (!activity) {
      return Response.json({ error: 'Activity not found' }, { status: 404 });
    }

    // Delete the file if it exists
    if (activity.filePath) {
      const filePath = path.join(process.cwd(), 'public', activity.filePath);
      try {
        await fs.unlink(filePath);
      } catch (err) {
        console.error('Error deleting file:', err);
      }
    }

    await InOut.findByIdAndDelete(id);

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}