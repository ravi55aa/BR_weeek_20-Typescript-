import { Response,Request,NextFunction } from "express";
import { HttpStatus } from "../../Config/httpStatus";
import { LoginService,CheckUserCred,PrintUsers } from "../../Services/user.service";
import { payloadInterface } from "../User/auth.controller";
import { registerSchema,updateSchema } from "../../Validation/zod";
import userModel from "../../Models/user.model";

const admin={
    email:"admin@gmail.com",
    password:"123456aA!"
}
Object.freeze(admin);

export class AdminLogin{
    private userService:LoginService;
    private userEditCheck:CheckUserCred;

    constructor(){
        this.userService=new LoginService();
        this.userEditCheck=new CheckUserCred();
    }

    adminLogin=async(req:Request,res:Response,next:NextFunction)=>{
        try{
            const {email,password}=req.body;

            if(email!=admin.email || password !=admin.password){
                return res.status(HttpStatus.UNAUTHORIZED).json({success:false,message:"admin auth is false"});
            }

            return res.status(HttpStatus.OK).json({success:true,message:"Admin login successfully",admin:req.body});

        }catch(err){
            next(err);
        }
    }

}


export class PrintUsersController{
    private printingUsers:PrintUsers;
    private userService:LoginService;
    private userEditCheck:CheckUserCred;

    constructor(){
        this.printingUsers=new PrintUsers();
        this.userService=new LoginService();
        this.userEditCheck=new CheckUserCred();

    }

    listUserData=async(req:Request,res:Response,next:NextFunction)=>{
        try{
            const users=await this.printingUsers.listAllUsers() ;
            return res.status(HttpStatus.OK).json({success:true,message:"Users fetched successfully",users:users});

        }  catch(err){
            next(err);
        }
    }

}


export class EditUser{
    private userService:LoginService;
    private userEditCheck:CheckUserCred;

    constructor(){
        this.userService=new LoginService();
        this.userEditCheck=new CheckUserCred();
    }


    getUserDataForEdit=async()=>{}


    editUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.params.id;

        const { name, email, password } = req.body;

        const validatePayload: payloadInterface = {
            name,
            email,
            password,
            profileImg:req.file?.filename||"",
        };

        // validate payload
        const validData = await updateSchema.parseAsync(validatePayload);

        // check if user exists
        const isUser = await this.userService.findUserById(userId);
        if (!isUser) {
            return res.status(404).json({
            success: false,
            message: "User not found",
            });
        }

        if(isUser.profileImg && !req.file?.filename){
            validatePayload.profileImg=isUser.profileImg;
        }

        // update user
        const updatedUser = await this.userService.updateUser(userId, validatePayload);

        return res.status(200).json({
            success: true,
            message: "User updated successfully",
            user: updatedUser,
        });
        } catch (err) {
        next(err);
        }
    };



    removeUser=async(req:Request,res:Response,next:NextFunction)=>{
        try{
            const {id}=req.params;
            await this.userEditCheck.removeUser(id);
            return res
                .status(HttpStatus.OK)
                .json({success:true,message:"user removed successfully"});
        }catch(err){
            next(err);
        }
    }
    


    createUser=async(req:Request,res:Response,next:NextFunction)=>{
        try{
            const {name,password,email} = req.body;

            const validatePayload:payloadInterface = {name:name,email:email,password:password,profileImg:""}
            const validData = await registerSchema.parseAsync(validatePayload);

            //business logic:
            const isUser=await this.userService?.findUserByMail(email);
            if(isUser){
                return res.status(409).json({success:false,message:"User already exist"});
            }
    
            const payload:payloadInterface={email,name:name,password:password,profileImg:""};
            const newUser=await this.userService.createUser(payload);
    
            return res.status(201).json({success:true,message:"User created successfully",user:newUser});
        }catch(err){
            next(err)   
        }
    }
}


//solid-single responsibility priciple iam FAILING