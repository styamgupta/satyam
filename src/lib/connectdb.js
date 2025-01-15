import mongoose, { connection } from "mongoose";

async function dbconnect() {
    if(connection.isconnected){
        console.log("alredy connected to database")
    }
    try {
        
        const db = await mongoose.connect(process.env.MONGO_URI || "",{})

        connection.isconnected=db.connections[0].readyState
          console.log("database connected first time");
    
    } catch (error) {
        console.log("database connection failed", error);
        
        process.exit(1)
    }
}
export default dbconnect;