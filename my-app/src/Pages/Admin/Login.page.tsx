import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { LoginFormData, LoginFormErrors } from '@/Bussiness/User/user.bussines'; 

import { adminLoginValidateForm as validateForm } from '@/Validators/Admin.validator';

import { handleAdminApi } from '@/Services/Admin/AdminLogin.service';

import { useDispatch } from 'react-redux';

import { setAdminAction } from '@/Store/AdminSlice';
import { adminCredType } from '@/Bussiness/Interfaces';


export default function AdminLoginForm() {

    const [formData, setFormData] = useState<LoginFormData>({
        email: 'admin@gmail.com',
        password: '123456aA!'
    });
    const navigate = useNavigate();
    const dispatch = useDispatch();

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
        if (!validateForm(formData, setErrors)) {
            console.log("The Validation error");
            return;
        }
        setIsLoading(true);
        try {
            const response = await handleAdminApi(formData);
            
            let resData = await response?.data?.admin;

            let adminCred: adminCredType = {
                email: resData.email,
                password:resData.email
            }

            localStorage.setItem("adminEmail", JSON.stringify(adminCred.email));

            dispatch(setAdminAction(adminCred));
            navigate("/admin/dashboard");
        } catch (error) {
            console.error('Admin login failed:', error.message);
            alert('Admin login failed. Replace with toastify');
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



    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                {/* Admin Header */}
                <div className="text-center">
                    <div className="mx-auto h-16 w-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4">
                        <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <h2 className="text-center text-3xl font-extrabold text-white">
                        Admin Portal
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-300">
                        Secure administrative access
                    </p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-lg rounded-xl shadow-2xl p-8 border border-white/20">
                    <div className="space-y-6" onKeyPress={handleKeyPress}>
                        <div className="space-y-4">
                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-200">
                                    Admin Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className={`mt-1 appearance-none relative block w-full px-4 py-3 border ${
                                        errors.email ? 'border-red-400' : 'border-gray-600'
                                    } placeholder-gray-400 text-white bg-white/10 backdrop-blur-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent sm:text-sm`}
                                    placeholder="Enter admin email"
                                />
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-400">{errors.email}</p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-200">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className={`mt-1 appearance-none relative block w-full px-4 py-3 border ${
                                        errors.password ? 'border-red-400' : 'border-gray-600'
                                    } placeholder-gray-400 text-white bg-white/10 backdrop-blur-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent sm:text-sm`}
                                    placeholder="Enter password"
                                />
                                {errors.password && (
                                    <p className="mt-1 text-sm text-red-400">{errors.password}</p>
                                )}
                            </div>
                        </div>


                        {/* Admin Login Button */}
                        <div>
                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={isLoading}
                                className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white ${
                                    isLoading
                                        ? 'bg-purple-500/50 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 shadow-lg hover:shadow-xl'
                                } transition duration-200 ease-in-out`}
                            >
                                {isLoading ? (
                                    <div className="flex items-center">
                                        <div className="animate-spin -ml-1 mr-3 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                                        Authenticating...
                                    </div>
                                ) : (
                                    <div className="flex items-center">
                                        <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                        Access Admin Panel
                                    </div>
                                )}
                            </button>
                        </div>

                        {/* Security Notice */}
                        <div className="text-center">
                            <p className="text-xs text-gray-400">
                                This is a secure admin area. All activities are logged.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}



