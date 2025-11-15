import api from "@/Api/axios";

export const registerAuthService = async (formData: object) => {
    const response = await api.post("/auth/register", formData);
    return response.data;
};

