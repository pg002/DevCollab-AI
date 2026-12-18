import {Request,Response} from "express";
import { env } from "../config/env.js";
import mongoose from "mongoose";

export const healthCheck= (_req:Request, res:Response)=>{
    res.status(200).json({
        status:"healthy",
        message:"DevCollab AI API is running",
        environment:env.nodeEnv,
    });
};

export const liveCheck = (_req: Request, res: Response) => {
    // Return HTTP 200 with status "alive"
        res.status(200).json({
            status:"alive",
        })
};

export const readyCheck = (_req: Request, res: Response) => {
    // Return HTTP 200 with status "alive"
    if(mongoose.connection.readyState === 1)
    {
        return res.status(200).json({
            status:"ready",
            database:"connected"
        });
    }
    
    return res.status(503).json({
           status:"not_ready",
            database:"disconnected"
        });
    
};