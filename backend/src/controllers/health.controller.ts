import {Request,Response} from "express";
import { env } from "../config/env.js";

export const healthCheck= (req:Request, res:Response)=>{
    res.status(200).json({
        status:"healthy",
        message:"DevCollab AI API is running",
        environment:env.nodeEnv,
    });
};