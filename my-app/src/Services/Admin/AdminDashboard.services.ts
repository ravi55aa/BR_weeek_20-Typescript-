import api from "@/Api/axios";
import { AxiosResponse } from "axios";

export const handleAdminAddUserApi=async(formData:object):Promise<AxiosResponse>=>{
    
        return await api.post("/admin/dashboard/createUser",formData,
            {headers : {
                "Content-Type":"multipart/form-data"
            }}
        );
}


export const handleAdminEditUserApi=async(formData:object,id:string):Promise<AxiosResponse>=>{
    
        return await api.put(`/admin/dashboard/editUser/${id}`,formData,
            {headers : {
                "Content-Type":"Multipart/form-data"
            }}
        );
}


export const handleAdminDeleteUserApi = async (id: string) => {
    return api.delete(`/admin/dashboard/removeUser/${id}`);
};
