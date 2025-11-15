import axios from "axios";


const api = axios.create({
    baseURL: "http://localhost:5000", // your backend URL
    headers: {
        "Content-Type": "application/json",
    },
});


api.interceptors.response.use(
    (response)=>{ return response },
    (error)=>{
        if(error.response){
            // Server responded with a status code out of 2xx range
            const statusCode = error.response.status;
            const errorMessage = error.response.data.message || 'An error occurred';

            // Handle different status codes accordingly
            if (statusCode === 401) {
                // Handle unauthorized error, for example by redirecting to login
                console.error('Unauthorized access - redirecting to login');
            } else if (statusCode === 500) {
                // Handle server errors
                console.error('Server error - try again later');
            } else {
                // Handle other types of errors
                console.error(`Error ${statusCode}: ${errorMessage}`);
            }
        } else if(error.request){
            console.error('Network error - check your internet connection');
            
        } else {
            console.log("Error in the axios",error.message);
        }
    }
)


api.interceptors.request.use(
    
    (config) => {
        const token=JSON.parse(localStorage.getItem("token"));

        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }

        return config; 
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api
