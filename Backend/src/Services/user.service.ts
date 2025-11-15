//all the mongoDB work will go here
import bcrypt from "bcrypt";
import userModel from "../Models/user.model";

interface payloadInterface {
    name:string,
    email:string,
    password:string,
    profileImg:string
}

export class LoginService{

    async findUserByMail(email:string){
        return await userModel.findOne({email});
    }

    async findUserById(id:string){
        return await userModel.findById(id);
    }

    async createUser(payload:payloadInterface){
        
        let {name,password,email,profileImg}=payload;

        const hashPass=await bcrypt.hash(password,10);

        const newUser=new userModel({
            name:name,
            password:hashPass,
            email:email,
            profileImg:profileImg||""
        });
        return await newUser.save();
    }

    async updateUser(id: string, data: payloadInterface) {
            return userModel.findByIdAndUpdate(id, data, {
            new: true, // return updated doc
            runValidators: true,
            });
        }
}

export class PrintUsers{
    async listAllUsers(){
        return await userModel.find({},{_id:1,name:1,email:1,profileImg:1});
    }
}

export class CheckUserCred{
    async isEmailExist(email:string,id:string){
        return await userModel.findOne({email:email,_id:{$ne:id}});
    }
    async saveEditedUser(user:any,id:string){
        return await userModel.updateOne({_id:id},user)        
    }
    async removeUser(id:string){
        return await userModel.findByIdAndDelete(id)
    }
}