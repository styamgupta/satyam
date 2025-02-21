import mongoose from "mongoose";

let isConnected = false; // ✅ Track connection status

async function dbconnect() {
    if (isConnected) {
        console.log("✅ Already connected to MongoDB");
        return;
    }

    try {
        const db = await mongoose.connect(process.env.MONGO_URI || "", {
            serverSelectionTimeoutMS: 5000, // ⏳ Timeout handle karo
            connectTimeoutMS: 10000
        });

        isConnected = db.connections[0].readyState;
        console.log("🚀 MongoDB connected successfully!");

    } catch (error) {
        console.error("❌ Database connection failed:", error.message);

        // ✅ Internet weak hone ka message detect karo
        if (error.message.includes("ETIMEDOUT") || error.message.includes("ETIMEOUT")) {
            console.error("⚠️ Your internet connection is weak!");
        }
    }
}

export default dbconnect;
