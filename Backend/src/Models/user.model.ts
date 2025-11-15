import mongoose,{Document,Schema,Model} from "mongoose";

export interface iUser extends Document {
    name:string,
    email:string,
    password:string,
    profileImg:string,
    createAt:Date,
    updateAt:Date
}

let userSchema = new Schema<iUser>(
    {
    name: {type:String,required:true,trim:true},
    email:{type:String,required:true,trim:true,unique:true},
    password:{type:String,required:true},
    profileImg :{type:String,required:false} //can check later;
    },
    {
        timestamps:true
    }
);

let userModel:Model<iUser>=mongoose.model("user",userSchema);

export default userModel;
