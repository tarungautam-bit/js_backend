import axios from "axios";
import { useAuthContext } from "../modules/auth/context/useAuthContext";



export default async function useApi(){
    const AuthContext = useAuthContext();

    const api = axios.create({
        baseURL:"http://localhost:5173/api",
        withCredentials:true
    })

    api.interceptors.request.use(config=>{
        // if (accessToken) {
        //     config.headers.Authorization = `Bearer ${accessToken}`;
        // }

        config.headers.Authorization = `Bearer ${AuthContext.accessToken}`
       
       return config;
    })

    api.interceptors.response.use(
        response=>response,
        async error =>{
            if(error.response && error.response.status===401){
                
                const res = await axios.post('/api/auth/refresh')
             
                AuthContext.setAcessToken(res.data.accessToken)

                error.confg.headers.Authorization =`Bearer ${res.data.accessToken}`

                return axios(error.config);
            }
            return Promise.reject(error)

        }

    );

    return api
}