import { useNavigate } from 'react-router-dom';
import { useDispatch,useSelector } from 'react-redux';

import React, { useState,useEffect, useRef } from 'react';

import { fetchUserByEmail } from '@/Resusable/Reuse';
import { setUserProfileImg } from '@/Store/UserSlice';
import { AppDispatch, RootState } from '@/Store/Store';
import { handleImageChange } from '@/Services/User/homepage.service';



interface UserProfile {
    username: string;
    email: string;   
    profileImage?: Blob|string;
}



export default function ProfilePage() {
    const navigate = useNavigate();
    const dispatch:AppDispatch=useDispatch();
    const [isLoading, setIsLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const state=useSelector((state:RootState)=>state.user);
    const [userProfile, setUserProfile] = useState<UserProfile>({
        username: state?.name||'John Doe',
        email: state?.email||'john.doe@example.com',
        profileImage:state?.profileImg|| null,
    });
    const [imgPreview,setPreview]=useState<string>("");   

    useEffect(()=>{
        fetchUserByEmail(dispatch);     
    },[]);

    useEffect(()=>{
        let user:UserProfile ={
            username:state?.name,
            email:state?.email,
            profileImage:state?.profileImg,
        }
        setUserProfile(user);
    },[state]);


    const handleImageEditTrue=async()=>{
        const formData=new FormData;
        formData.append("profileImg",userProfile.profileImage);

        try{
            const response=await handleImageChange(formData,state.email);

            const userProfile=response.data.profileImg
            dispatch(setUserProfileImg(userProfile));

            console.log("The image is saved succesffully");
            return response.data;
            
        }catch(err){
            return console.log(err.message);
        }
    }


    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
        setIsLoading(true);
        
        // Create preview URL
        const imageUrl = URL.createObjectURL(file);
        setPreview(imageUrl)
        
        // Simulate upload delay
        setTimeout(() => {
            setUserProfile(prev => ({
            ...prev,
            profileImage: file
            }));
            setIsLoading(false);
        }, 1500);
        }
    };


    const handleImageClick = () => {
        fileInputRef.current?.click();
    };


    const handleRemoveImage = () => {
        setUserProfile(prev => ({
        ...prev,
        profileImage: ""
        }));
    };


    const handleBackToHome = () => {
        navigate('/home');
    };



    return (
        <div id='profile' className=" min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
                <div className="flex items-center">
                <button
                    onClick={handleBackToHome}
                    className="mr-4 text-gray-600 hover:text-indigo-600 transition duration-150 ease-in-out"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <h1 className="text-xl font-extrabold text-gray-900">Profile</h1>
                </div>
                
                <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-700">
                    {userProfile?.username}
                </span>
                </div>
            </div>
            </div>
        </nav>

        {/* Main Content */}
        <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl w-full space-y-8">
            {/* Profile Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
                <div className="text-center">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
                    My Profile
                </h2>
                
                {/* Profile Image Section */}
                <div className="relative inline-block mb-6">
                    <div className="relative">
                    {userProfile?.profileImage ? (
                        // Show existing image
                        <div className="relative">
                        <img
                            src={imgPreview||`http://localhost:5000/uploads/${userProfile?.profileImage}`}
                            alt="Profile"
                            className="w-32 h-32 rounded-full object-cover border-4 border-gray-200"
                        />
                        {isLoading && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full">
                            <div className="animate-spin h-6 w-6 border-2 border-white border-t-transparent rounded-full"></div>
                            </div>
                        )}
                        </div>
                    ) : (
                        // Show placeholder when no image
                        <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center border-4 border-gray-200">
                        {isLoading ? (
                            <div className="animate-spin h-6 w-6 border-2 border-indigo-600 border-t-transparent rounded-full"></div>
                        ) : (
                            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        )}
                        </div>
                    )}
                    
                    {/* Camera icon overlay */}
                    <button
                        onClick={handleImageClick}
                        disabled={isLoading}
                        className="absolute bottom-0 right-0 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-2 shadow-lg transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </button>
                    </div>
                    
                    {/* Hidden file input */}
                    <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    />
                </div>

                {/* Action Buttons for Image */}
                <div className="flex justify-center space-x-4 mb-6">
                    {userProfile?.profileImage ? (
                    <>
                        <button
                        onClick={handleImageEditTrue}
                        disabled={isLoading}
                        className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                        Change Image
                        </button>
                        <button
                        onClick={handleRemoveImage}
                        disabled={isLoading}
                        className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                        Remove Image
                        </button>
                    </>
                    ) : (
                    <button
                        onClick={handleImageClick}
                        disabled={isLoading}
                        className="px-6 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Uploading...' : 'Set Profile Image'}
                    </button>
                    )}
                </div>
                </div>

                {/* User Information */}
                <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Username
                    </label>
                    <div className="px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-900">
                        {userProfile?.username}
                    </div>
                    </div>
                    
                    <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                    </label>
                    <div className="px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-900">
                        {userProfile?.email}
                    </div>
                    </div>
                </div>

                </div>
            </div>
            </div>
        </div>
        </div>
    );
}