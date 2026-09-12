import { useState } from "react";
import { useContext } from "react";
import { createContext } from "react";

const AuthContext = createContext(null);

export default function AuthProvider({children}){
    const [user,setUser] = useState(null);
    const [accessToken,setAccessToken]= useState(null);

    return (
        <AuthContext.Provider value = {{user,setUser,accessToken,setAccessToken}}>
            {children}
        </AuthContext.Provider>
    )

}


export function useAuthContext (){
    const context = useContext(AuthContext);

    if(!context) {
        throw new Error("use Auth Context must be within an Auth Provider")
    }

    return context
}