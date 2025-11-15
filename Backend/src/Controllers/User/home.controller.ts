import { NextFunction,Response,Request } from "express";
import userModel from "../../Models/user.model";
import { HttpStatus } from "../../Config/httpStatus";
import { success } from "zod";

export const changeProfile=async(req:Request,res:Response,next:NextFunction)=>{

    try{
        let {email}=req.query;

        const user=await userModel.findOne({email:email});
        console.log({"email":email,userObject:user});

        if(!user || Object.keys(user).length<=0){
            return res.status(HttpStatus.CONFLICT).json({message:"User not found",success:false})
        }

        const profileImg=req.file?.filename;

        //This is a service code move to service folder; 
        const updatedUser=await userModel.findOneAndUpdate (
            {email:email},
            {$set :{ 
                profileImg:profileImg}
            }
        );

        return res.status(HttpStatus.OK).json({message:"profileImg changed successsfully",success:true,profileImg:profileImg});
    }catch(err){ 
        next(err);
    }
}



export const getUserByEmail=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const {email}=req.query;
        const user=await userModel.findOne({email:email});

        if(!user || Object.keys(user).length<=0){
            return res.status(HttpStatus.CONFLICT).json({message:"user not found by provided email",success:false})
        }

        return res.status(HttpStatus.OK).json({success:true,message:"User data fetched successfully",user:user});
    }catch(err){
        next(err);
    }
}