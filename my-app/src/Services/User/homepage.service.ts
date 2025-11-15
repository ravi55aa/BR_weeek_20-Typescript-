import api from "@/Api/axios";
import { AxiosResponse } from "axios";


export const handleImageChange = async(formData:FormData,email:string) :Promise<AxiosResponse>=>{
    let userParams={email:email};

    const response=await api.post("/home/changeImage",formData,
        {
            headers :{"Content-Type":"multipart/form-data"},
            params:userParams
        }); 
    return response;
}


export const getUserByEmail=async():Promise<AxiosResponse>=>{
    const email=JSON.parse(localStorage.getItem("userEmail"));

    const response=await api.get("/home/getUserCredByEmail",{params:{email:email}})
    console.log("@homepage service",response);
    
    return response;
}