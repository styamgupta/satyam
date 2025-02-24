import { NextResponse } from "next/server";
import { cookies } from "next/headers";
export const runtime = "nodejs"; // ✅ Edge se Node.js runtime pe shift

export async function POST() {
    // ✅ Token Delete Karna
    const cookieStore = await cookies();
    cookieStore.set("token", "", { maxAge: -1 });

    return NextResponse.json({ message: "Logout successful" }, { status: 200 });
}
