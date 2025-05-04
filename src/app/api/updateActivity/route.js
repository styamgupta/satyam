// app/api/updateActivity/route.js
import InOut  from "@/models/InOut";
import { dbconnect } from "@/lib/connectdb";

export async function POST(req) {
  await dbconnect();
  
  try {
    const { id, fileName, msg } = await req.json();
    
    const updated = await InOut.findByIdAndUpdate(id, {
      fileName,
      msg
    }, { new: true });

    if (!updated) {
      return Response.json({ error: 'Activity not found' }, { status: 404 });
    }

    return Response.json({ success: true, data: updated });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}