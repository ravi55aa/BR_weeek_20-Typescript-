import { LoginFormData,LoginFormErrors } from "@/Bussiness/User/user.bussines";
import type { Dispatch, SetStateAction } from "react";


export const adminLoginValidateForm = (formData:LoginFormData,setErrors:Dispatch<SetStateAction<LoginFormErrors>>): boolean => {
    const newErrors: LoginFormErrors = {};

    if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
        newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};