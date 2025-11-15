import React,{useState,useCallback, useEffect} from "react";

import { handleAdminListUserApi } from "@/Services/Admin/AdminLogin.service";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/Store/Store";
import { filterUsers,adminActionStoreUsers } from "@/Store/AdminSliceUsers";

const SearchBar: React.FC = () => {
    const [searchVal,setSearchVal]=useState<string>("");
    let dispatch:AppDispatch=useDispatch();

    useEffect(()=>{
        const fetchData=async()=>{
            const response=await handleAdminListUserApi();
            const users=await response.data.users;
            dispatch(adminActionStoreUsers(users));
        }
        fetchData();
    },[searchVal])


    const handleOnChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        return setSearchVal(e.target.value);
    }

    const handleButtons=useCallback((e:React.MouseEvent<HTMLButtonElement>)=>{
        if(e.currentTarget.name=="cancel"){
            return setSearchVal("");
        } else {
            return dispatch(filterUsers(searchVal))
        }
    },[searchVal]);

    return (
        <div className="w-full max-w-xl mt-6">
        <div className="flex items-center space-x-2 bg-white shadow-md rounded-2xl p-3">
            {/* Input */}
            <input
            type="text"
            onChange={handleOnChange}
            placeholder="Search student..."
            value={searchVal}
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Buttons */}
            <button
            type="button"
            name="search"
            onClick={handleButtons}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-colors"
            >
            Search
            </button>
            <button
            type="button"
            name="cancel"
            onClick={handleButtons}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-xl transition-colors"
            >
            Cancel
            </button>
        </div>
        </div>
    );
};

export default SearchBar;
