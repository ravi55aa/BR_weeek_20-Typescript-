export interface FormData {
    username: string;
    email: string;
    password1: string;
    password2: string;
}

export interface FormErrors { //reg
    username?: string;
    email?: string;
    password1?: string;
    password2?: string;
}


export interface LoginFormData { //login
    email: string;
    password: string;
}

export interface LoginFormErrors {
    email?: string;
    password?: string;
}