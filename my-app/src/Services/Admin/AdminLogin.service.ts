import api from "@/Api/axios";
import { AxiosResponse } from "axios";

export const handleAdminApi=async(loginCred:object):Promise<AxiosResponse>=>{
        return await api.post("/admin/login",loginCred);
}

export const handleAdminListUserApi=async():Promise<AxiosResponse>=>{
        return await api.get("/admin/listusers");
}

