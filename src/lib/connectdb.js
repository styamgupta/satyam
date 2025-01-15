import mongoose, { connection } from "mongoose";

async function dbconnect() {
    if(connection.isconnected){
        console.log("alredy connected to database")
    }
    try {
        
        const db = await mongoose.connect("mongodb://127.0.0.1:27017/userdata" || "",{})

        connection.isconnected=db.connections[0].readyState
          console.log("database connected first time");
    
    } catch (error) {
        console.log("database connection failed", error);
        
        process.exit(1)
    }
}
export default dbconnect;