import React from 'react'
import useApi from '../../../shared/useApi'
import { useState } from 'react';
import { useAuthContext } from '../context/useAuthContext';
import {useNavigate} from 'react-router';
import useApi from '../../../shared/useApi';


const Register = () => {

  const api = useApi();

  const [name,setName] = useState();
  const [email,setEmail] = useState();
  const [password, setPassword] = useState();

  const authContext = useAuthContext()

  const navigate = useNavigate();

  const handleSubmit = async (e)=>{
    e.preventDefault();

    const response = await api.post('/auth/register',{
      name,email,password
    })


    authContext.setAccessToken(response.data.accessToken);
    authContext.setUser(response.data.data.user);



    navigate('/profile');

  }

  
  return (
    <div>
      <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
        <input type="text"
            className='border p-2 rounded-sm'
            placeholder='name' 
            value={name}
            onChange={(e)=>setName(e.target.value)}
        />
        <input type="email"
              className='border p-2 rounded-sm'
            placeholder='email' 
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
        />
        <input type="password"
            className='border p-2 rounded-sm'
            placeholder='password' 
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
        />

        <button type="submit"   className='border p-2 bg-blue-200 rounded-sm'>Register</button>
      </form>
    </div>
  )
}

export default Register