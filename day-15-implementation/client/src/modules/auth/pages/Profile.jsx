
import React ,{useEffect}from 'react'
import { useAuthContext } from '../context/useAuthContext'
import useApi from '../../../shared/useApi'

const Profile = () => {




  const authContext = useAuthContext();
  const api = useApi();

  async function fetchProfile(){

    const response = await api.get('/auth/me');

    authContext.setUser(response.data.data.user);
  }

  useEffect(()=>{fetchProfile()},[])


  const authcontext = useAuthContext()
  return (
    <div>
        <h1>Profile</h1>
        <p>Name : {authcontext.user?.name}</p>
        <p>Email : {authcontext.user?.email}</p>

    </div>
  )
}

export default Profile