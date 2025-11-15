//----------------------------registration:
import type { FormData,FormErrors,LoginFormErrors,LoginFormData } from "@/Bussiness/User/user.bussines";
import type { Dispatch, SetStateAction } from "react";


//Reg;
export const validateForm = (formData:FormData,setErrors:Dispatch<SetStateAction<FormErrors>>): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.username.trim()) {
        newErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
        newErrors.username = 'Username must be at least 3 characters';
    }

    if (!formData.email.trim()) {
        newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password1) {
        newErrors.password1 = 'Password is required';
    } else if (formData.password1.length < 6) {
        newErrors.password1 = 'Password must be at least 6 characters';
    }

    if (!formData.password2) {
        newErrors.password2 = 'Please confirm your password';
    } else if (formData.password1 !== formData.password2) {
        newErrors.password2 = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};



export const loginValidateForm = (formData:LoginFormData,setErrors:Dispatch<SetStateAction<LoginFormErrors>>): boolean => {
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