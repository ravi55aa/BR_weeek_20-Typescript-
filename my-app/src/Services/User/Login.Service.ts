import api from "@/Api/axios";
import { AxiosResponse } from "axios";
import { userCredentialsType } from "@/Bussiness/Interfaces";

export const handleApi=async(payload:object):Promise<AxiosResponse>=>{
    const response=await api.post<userCredentialsType>("/auth/login",payload);
    return response;
}



