import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { useSelector,useDispatch } from 'react-redux';

import { RootState } from '@/Store/Store';
import { clearUser } from '@/Store/UserSlice';
import { fetchUserByEmail } from '@/Resusable/Reuse';


export default function HomePage() {
    const navigate = useNavigate();
    const dispatch=useDispatch();
    
    const [username] = useState('Ravi A A'); 
    const user=useSelector((store:RootState)=>store.user);


    useEffect(()=>{
        fetchUserByEmail(dispatch);
    },[]);


    const handleProfileClick = () => {
        navigate('/profile');
    };    
    
    
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userEmail");
        
        dispatch(clearUser());
        navigate("/login");
        return true;
    }; 
    
    
    return (
        <div className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
                {/* Logo/Brand */}
                <div className="flex-shrink-0">
                <h1 className="text-xl font-extrabold text-gray-900">MyApp</h1>
                </div>
                
                {/* Navigation Links */}
                <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                    <a href="#" className="text-gray-900 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out">
                    Home
                    </a>
                    <a href="#" className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out">
                    Dashboard
                    </a>
                    <a href="#" className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out">
                    Settings
                    </a>
                </div>
                </div>

                {/* User Menu */}
                <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-700">
                    Welcome, {user.name||username}
                </span>
                <button
                    onClick={handleLogout}
                    className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out"
                >
                    Logout
                </button>
                </div>
            </div>
            </div>
        </nav>

        {/* Main Content */}
        <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl w-full space-y-8 text-center">
            {/* Welcome Section */}
            <div>
                <h2 className="mt-6 text-center text-4xl font-extrabold text-gray-900">
                Welcome back, {user.name||username}!
                </h2>
                <p className="mt-2 text-center text-lg text-gray-600">
                Ready to start your journey today?
                </p>
            </div>

            {/* Quote Section */}
            <div className="mt-12 bg-white rounded-lg shadow-sm p-8 border border-gray-200">
                <blockquote className="text-center">
                <p className="text-xl font-medium text-gray-900 leading-relaxed">
                    "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle."
                </p>
                <footer className="mt-4">
                    <cite className="text-sm text-gray-600 font-medium">
                    - Steve Jobs
                    </cite>
                </footer>
                </blockquote>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-4">
                <button
                onClick={handleProfileClick}
                className="group relative w-full max-w-md mx-auto flex justify-center py-3 px-6 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
                >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Visit Profile Page
                </button>
                
                <button
                onClick={() => navigate('/dashboard')}
                className="group relative w-full max-w-md mx-auto flex justify-center py-3 px-6 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
                >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Go to Dashboard
                </button>
            </div>

            {/* Additional Info */}
            <div className="mt-12">
                <p className="text-sm text-gray-600">
                Having trouble? 
                <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 ml-1 transition duration-150 ease-in-out">
                    Contact support
                </a>
                </p>
            </div>
            </div>
        </div>
        </div>
    );
}