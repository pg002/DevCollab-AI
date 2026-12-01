import {Request,Response} from "express";

export const healthCheck= (req:Request, res:Response)=>{
    res.status(200).json({
        status:"healthy",
        message:"DevCollab AI API is running",
    });
};