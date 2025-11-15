
import { AppDispatch } from "@/Store/Store";
import { setUserAction } from "@/Store/UserSlice";

import { getUserByEmail } from "@/Services/User/homepage.service";
import { userCredentialsType } from '@/Bussiness/Interfaces';



export const fetchUserByEmail = async (dispatch:AppDispatch) => {
    // const navigate=useNavigate();
    // const dispatch:AppDispatch=useDispatch();


    try {
        const response=await getUserByEmail();
        const user=response.data?.user;
        // const resData=response?.data;
        console.log("The response iss",response);
        
        let userCred:userCredentialsType = {
            name:user?.name,
            email:user?.email,
            token:user?.token||null,
            profileImg:user?.profileImg||null
        }

        dispatch(setUserAction(userCred));

    } catch (error) {
        console.error('Login failed:', error.message);
        return false;
    } 

    return;
};