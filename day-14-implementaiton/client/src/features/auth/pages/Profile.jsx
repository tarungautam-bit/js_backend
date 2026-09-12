import React from 'react'
import { useAuth } from '../../context/AuthContext'

const Profile = () => {

    const {loading,user,isAuthenticated,logout} = useAuth();

    if(loading){
        return <div>Not Logged In</div>
    }
  return (
    <div>
      <h1>Profile</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}

export default Profile