import mongoose from "mongoose";

import {env} from "./env.js";


export async function connectDB() {
    try {
        await mongoose.connect(env.mongodbUri);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        throw error;
    }
}
export async function disconnectDB() {
    try {
        await mongoose.connection.close();
        console.log("MongoDB disconnected successfully");
    } catch (error) {
        console.error("MongoDB disconnection failed:", error);
        throw error;
    }
}

mongoose.connection.on("disconnected",()=>{
      console.log("MongoDB disconnected");
});

mongoose.connection.on("error",(error)=>{
    console.error("MongoDB connection error:",error);
})