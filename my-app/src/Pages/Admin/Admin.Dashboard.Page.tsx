
//The error is, id is not in the interface;
//ignore the error;


import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch,useSelector } from 'react-redux';

import SearchBar from '@/Components/SearchBar.AdminDashboard';
import { handleAdminListUserApi } from '@/Services/Admin/AdminLogin.service';
import { AppDispatch, RootState } from '@/Store/Store';
import { adminActionStoreUsers,consoleState } from '@/Store/AdminSliceUsers';
import { 
    handleAdminAddUserApi,
    handleAdminEditUserApi,
    handleAdminDeleteUserApi 
} from '@/Services/Admin/AdminDashboard.services';


export interface stateValues {
        name: string,
        email: string,
        password: string,
        profileImg:null|string|File,
}

export default function AdminDashboard() {
    const [users, setUsers] = useState<stateValues[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState('create'); // 'create', 'edit', 'delete'=>This si a modal
    const [selectedUser, setSelectedUser] = useState(null);
    const [formData, setFormData] = useState<stateValues>();

    const navigate = useNavigate();

    const store=useSelector((state:RootState)=>state.adminUser);
    const dispatch:AppDispatch=useDispatch();

    const fetchUser=async()=>{
        const response=await handleAdminListUserApi();
        const users=await response.data.users;
        dispatch(adminActionStoreUsers(users));
        return;
    }

    useEffect(()=>{
        setUsers(store.visibleUsers);
    },[store.visibleUsers]);

    useEffect(()=>{
        fetchUser();
    },[]);



    const handleLogout = () => {
        localStorage.removeItem("adminEmail");
        navigate("/adminLogin");
    };



    const handleProfileClick = () => {
        console.log('Navigate to profile');
    };

    const openModal = (type, user = null) => {
        setModalType(type);
        setSelectedUser(user);
        if (type === 'create') {
        setFormData({ name: '', email: '', password: '', profileImg: null });
        } else if (type === 'edit' && user) {
        setFormData({ name: user.name, email: user.email, password: user.password, profileImg: user.profileImg });
        }
        setShowModal(true);
    };



    const closeModal = () => {
        setShowModal(false);
        setSelectedUser(null);
        setFormData({ name: '', email: '', password: '', profileImg: null });
    };



    const handleSubmit = async() => {
        const theFormData=new FormData();
                    theFormData.append("profileImg",formData.profileImg);
                    theFormData.append("name",formData.name);
                    theFormData.append("password",formData.password);
                    theFormData.append("email",formData.email);
        try{
                if (modalType === 'create') {
                if (formData.name && formData.email) {
                    await handleAdminAddUserApi(theFormData);
                }
                } else if (modalType === 'edit' && selectedUser) {
                    await handleAdminEditUserApi(theFormData,selectedUser._id);
                }
                await fetchUser();
                closeModal();
        } catch(err){
            console.log(err.message);
            return err.message;
        }
    };

    const handleDelete = async() => {
        try{
            await handleAdminDeleteUserApi(selectedUser._id);
            closeModal();
            await fetchUser();
        } catch(err){
            console.log(err.message);
            return;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
                <div className="flex-shrink-0">
                <h1 className="text-xl font-extrabold text-gray-900">MyApp Admin</h1>
                </div>
                
                <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                    <a href="#" className="text-gray-900 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out">
                    Dashboard
                    </a>
                </div>
                </div>

                <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-700">
                    Admin: Ravi A A
                </span>
                
                <button
                    type='button'
                    onClick={handleLogout}
                    className="text-gray-400 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out underline"
                >
                    Logout
                </button>
                </div>
            </div>
            </div>
        </nav>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8 flex justify-between items-center">
            <div>
                <h2 className="text-3xl font-extrabold text-gray-900">User Management</h2>
                <p className="mt-2 text-lg text-gray-600">Manage and monitor user accounts</p>
            </div>
            </div>

            <div className="mb-0 flex justify-between items-center">
            <SearchBar/>
            {/* Add User Button */}
            <button
                onClick={() => openModal('create')}
                className="flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
            >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add User
            </button>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mt-2">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                    </th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {users?.map((user,id) => (
                    <tr key={id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                            <div className="overflow-hidden h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                                {user?.profileImg 
                                ?
                                (
                                    <img src={`http://localhost:5000/uploads/${user?.profileImg}`} alt="Profile" />
                                )
                                :
                                (
                                <span className='text-bold capitalize text-indigo-800'>
                                    {user?.name.split(' ').map(n => n[0]).join('')}
                                </span>
                                )}    
                            </div>
                            </div>
                            <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{user?.name}</div>
                            <div className="text-sm text-gray-500">{user?.email}</div>
                            </div>
                        </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button
                            onClick={() => openModal('edit', user)}
                            className="text-indigo-600 hover:text-indigo-900 transition duration-150 ease-in-out"
                        >
                            Edit
                        </button>
                        <button
                            onClick={() => openModal('delete', user)}
                            className="text-red-600 hover:text-red-900 transition duration-150 ease-in-out"
                        >
                            Delete
                        </button>
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
            </div>
        </div>

        {/* Modal */}
        {showModal && (
            <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                <div className="absolute inset-0 bg-gray-500 opacity-75" >

                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                
                <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                    <div className="sm:flex sm:items-start">
                    <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                        {modalType === 'create' ? 'Create New User' : 
                        modalType === 'edit' ? 'Edit User' : 'Delete User'}
                        </h3>
                        
                        {modalType === 'delete' ? (
                        <div>
                            <p className="text-sm text-gray-500">
                            Are you sure you want to delete <strong>{selectedUser?.name}</strong>? This action cannot be undone.
                            </p>
                        </div>
                        ) : (
                        <div className="space-y-4">
                            <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                            </div>
                            
                            <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                            </div>
                            
                            <div>
                            <label className="block text-sm font-medium text-gray-700">Password</label>
                            <input
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                            </div>
                            
                            <div>
                            <label className="block text-sm font-medium text-gray-700">Profile</label>
                            <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                setFormData({ ...formData, profileImg: e.target.files[0] });
                                }
                            }}
                            />

                            {formData.profileImg && typeof formData.profileImg !== 'string' && (
                            <img
                                src={URL.createObjectURL(formData.profileImg)}
                                alt="preview"
                                className="mt-2 h-24 w-24 object-cover rounded"
                            />
                            )}
                                
                            </div>
                        </div>
                        )}
                    </div>
                    </div>
                </div>
                
                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                    {modalType === 'delete' ? (
                    <>
                        <button
                        type="button"
                        onClick={handleDelete}
                        className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm transition duration-150 ease-in-out"
                        >
                        Delete
                        </button>
                        <button
                        type="button"
                        onClick={closeModal}
                        className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:w-auto sm:text-sm transition duration-150 ease-in-out"
                        >
                        Cancel
                        </button>
                    </>
                    ) : (
                    <>
                        <button
                        type="button"
                        onClick={handleSubmit}
                        className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm transition duration-150 ease-in-out"
                        >
                        {modalType === 'create' ? 'Create' : 'Save Changes'}
                        </button>
                        <button
                        type="button"
                        onClick={closeModal}
                        className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:w-auto sm:text-sm transition duration-150 ease-in-out"
                        >
                        Cancel
                        </button>
                    </>
                    )}
                </div>
                </div>
            
            </div>
            </div>
            </div>
            </div>
        )}
        </div>
    );
}