import {Request,Response,NextFunction} from "express";
import {verifyToken} from "../Config/jwt";

export const authenticateUser=(req:Request,res:Response,next:NextFunction)=>{
    const auth=req.headers.authorization;
    const token = auth?.startsWith("Bearer ") ? auth.slice(7) :undefined;

    if(!token) return res.status(409).json({message:"Missing token"});//authentication error; pass it has the authentication error;

    try{
        const decode = verifyToken(token);
        (req as any).user=decode;
        next();
    } catch(error){
        return res.status(401).json({err:error,message:"invalid or expired token"});
    }
}