import React, { useState,useCallback } from 'react';
import { useNavigate} from 'react-router-dom';

import { LoginFormData,LoginFormErrors } from '@/Bussiness/User/user.bussines'; 

import { loginValidateForm as validateForm }  from '@/Validators/User.validator';

import { handleApi } from '@/Services/User/Login.Service';

import { useDispatch } from 'react-redux';

import { setUserAction } from '@/Store/UserSlice';
import { userCredentialsType } from '@/Bussiness/Interfaces';


export default function LoginForm() {

    const [formData, setFormData] = useState<LoginFormData>({
        email: 'luffy@gmail.com',
        password: '123456aA!'
    });
    const [passType,setPasswordType]=useState("password");
    const navigate=useNavigate();
    const dispatch=useDispatch();

    const [errors, setErrors] = useState<LoginFormErrors>({});
    const [isLoading, setIsLoading] = useState(false);



    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
        ...prev,
        [name]: value
        }));
        
        if (errors[name as keyof LoginFormErrors]) {
        setErrors(prev => ({
            ...prev,
            [name]: undefined
        }));
        }
    };


    const handleSubmit = async () => {
        if (!validateForm(formData,setErrors)) {
            console.log("The Validation error");
            return;
        }
        setIsLoading(true);
        try {
            const response=await handleApi(formData);
            console.log(response);
            let resData=await response?.data?.user;
            console.log("The response data",resData);

            let userCred:userCredentialsType = {
                name:resData._doc.name,
                email:resData._doc.email,
                token:resData.token,
                profileImg:resData._doc?.profileImg||null
            }

            localStorage.setItem("userEmail",JSON.stringify(userCred.email));
            localStorage.setItem("token",JSON.stringify(userCred.token));

            dispatch(setUserAction(userCred));
            navigate("/home");
        } catch (error) {
            console.error('Login failed:', error.message);
            alert('Login failed. Replace to the toastify');
        } finally {
            setIsLoading(false);
        }
        return;   
    };



    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    };


    const handleShowPassword=useCallback(()=>{
        setPasswordType((prev)=>prev=="password"?"text":"password");
        return; 
    },[passType]);



    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
            <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                Sign in to your account
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
                Enter your email and password to continue
            </p>
            </div>
            
            <div className="mt-8 space-y-6" onKeyPress={handleKeyPress}>
            <div className="space-y-4">
                {/* Email Field */}
                <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email Address
                </label>
                <input
                    id="email"
                    name="email"
                    type="email"
                
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`mt-1 appearance-none relative block w-full px-3 py-2 border ${
                    errors.email ? 'border-red-300' : 'border-gray-300'
                    } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm`}
                    placeholder="Enter your email"
                />
                {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
                </div>

                {/* Password Field */}
                <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                </label>
                <input
                    id="password"
                    name="password"
                    type={passType}

                    value={formData.password}
                    onChange={handleInputChange}
                    className={`mt-1 appearance-none relative block w-full px-3 py-2 border ${
                    errors.password ? 'border-red-300' : 'border-gray-300'
                    } placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm`}
                    placeholder="Enter your password"
                />
                <div className='flex justify-end'>
                <label className='mr-1'>Show-password  </label>
    
                <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    
                    onClick={handleShowPassword}
                    className="h-4 w-4 mt-1 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                /> 
                </div>
                
                {errors.password && (
                    <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                )}
                </div>
                
            </div>

            {/* Login Button */}
            <div>
                <button
                type="button"
                onClick={handleSubmit}
                disabled={isLoading}
                className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white ${
                    isLoading
                    ? 'bg-indigo-400 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
                } transition duration-150 ease-in-out`}
                >
                {isLoading ? (
                    <div className="flex items-center">
                    <div className="animate-spin -ml-1 mr-3 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                    Signing in...
                    </div>
                ) : (
                    'Sign in'
                )}
                </button>
            </div>

            {/* Register Link */}
            <div className="text-center">
                <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <button
                    type="button"
                    className="font-medium text-indigo-600 hover:text-indigo-500"
                    onClick={()=>navigate("/")}
                >
                    Sign up here
                </button>
                </p>
            </div>
            </div>
        </div>
        </div>
    );
}