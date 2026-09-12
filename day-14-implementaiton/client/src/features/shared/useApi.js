import React from 'react'
import { useAuth } from '../context/AuthContext'

const useApi = () => {

    const authContext = useAuth();

    const api = axios.create({
        baseUrl : "http://localhost:5173/api",
        withCredentials:true
    })

    api.interceptors.request.use(config=>{
          
        config.headers.Authorization = `Bearer ${authContext.accessToken}`

        return config
    })

    api.interceptors.response.use(
        response=>response,
        async(error)=>{
            if(error.response && error.response.status === 401){

                const res = await axios.post('/api/auth/refresh');

                authContext.accessToken(res.data.accessToken)

                error.config.headers.Authorization =`Bearer ${res.data.accessToken}`

                return axios(error.config)
            }
            return Promise.reject(error);
        }
    )
  return api
}

export default useApi