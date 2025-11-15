import {NextFunction, Request,Response} from "express";
import z, { string, success } from "zod";

import { HttpStatus } from "../../Config/httpStatus";
import {signToken as signAccessToken ,signRefreshToken,verifyRefreshToken} from "../../Config/jwt";

import {registerSchema,loginSchema as validateCredentials} from "../../Validation/zod";
import { LoginService } from "../../Services/user.service";

export interface payloadInterface {
    name:string,
    email:string,
    password:string,
    profileImg:string,
}

export class UserController {
    private userService : LoginService;

    constructor(){
        this.userService=new LoginService;
    }

    regUser=async(req:Request,res:Response,next:NextFunction)=>{
        try{
            const {username,password1,email} = req.body;

            const validatePayload:payloadInterface = {name:username,email:email,password:password1,profileImg:""}
            const validData = await registerSchema.parseAsync(validatePayload);

            //business logic:
            const isUser=await this.userService?.findUserByMail(email);
            if(isUser){
                return res.status(409).json({success:false,message:"User already exist"});
            }
    
            const payload:payloadInterface={email,name:username,password:password1,profileImg:""};
            const newUser=await this.userService.createUser(payload);
    
            return res.status(201).json({success:true,message:"User created successfully",user:newUser});
        } catch(error){
            if (error instanceof z.ZodError) {
                    return res.status(400).json({ error: error.issues });
                }
            next(error); 
        } 
    }

    loginUser=async(req:Request,res:Response,next:NextFunction)=>{
        try{

        let {email,password}=req.body;

        const validateData=await validateCredentials.parseAsync({email,password});

        const user = await this.userService.findUserByMail(email);
        
        if (!user) {
            return res.status(HttpStatus.UNAUTHORIZED).json({ error: "User not found" });
        }

        const token=signAccessToken(email);
        const refreshToken=signRefreshToken(email);

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });



        return res.status(HttpStatus.OK).json({success:true,message:"userLogin-successfully",user:{...user,token:token}});

        } catch(error){
            next(error);
        }
    }

    refreshToken=(req:Request,res:Response,next:NextFunction)=>{
        const token=req.cookies.refreshToken;
        
        if(!token) {  
            return res.status(HttpStatus.UNAUTHORIZED).json(
                {success:false,message:"Refresh token must watch"});
            }
            
        try{
            const decoded=verifyRefreshToken(token);
            let decodesEmail:string=decoded.email;
            const newAccessToken = signAccessToken(decodesEmail);
        return res.json({ accessToken: newAccessToken });
        }
        catch(error){
            next(error);
        }
    }
}