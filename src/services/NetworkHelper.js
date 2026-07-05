import axios from "axios";
import { Constant } from "../utils/Constant.js";

const axiosInstance = axios.create({
    baseURL:Constant.API_BASE_URL,
    timeout:10000,
    headers:{
        "Content-Type": "application/json"
    }
})

// axiosInstance.interceptors.request.use(
//     (config)=>{        
//         config.headers.Authorization = 1;
//         return config;
//     },
//     (error)=>Promise.reject(error)
// )

export default axiosInstance