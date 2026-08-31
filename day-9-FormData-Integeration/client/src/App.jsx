import React from 'react'
import {useForm} from 'react-hook-form'
import axios from "axios"

const App = () => {

  const {register,formState:{errors},handleSubmit,reset}= useForm();

  const submitHandler = async(data)=>{

    const formData = new FormData();
    formData.append('name',data.name)
    formData.append('email',data.email)
    
    for (let i = 0; i < data.images.length; i++) { formData.append("images", data.images[i]); }

    const res = await axios.post('http://localhost:3000/create',formData)
    
    if(res.status ==200){
      reset();
    }

  }
  return (
    <div>
      <form onSubmit={handleSubmit(submitHandler)}>
          <div>
              <label>Name</label>
              <br />
              <input
                  {...register('name')}
                  type="text"
                  name="name"
                  placeholder="Enter your name"
              />
          </div>

          <br />

          <div>
              <label>Email</label>
              <br />
              <input
                  {...register('email')}

                  type="email"
                  name="email"
                  placeholder="Enter your email"
              />
          </div>

          <br />

          <div>
              <label>Profile Picture</label>
              <br />
              <input
                  {...register('images')}
                    multiple
                  type="file"
                 
                  accept="image/*"
              />
          </div>

          <br />

          <button type="submit">
              Submit
          </button>
      </form>
    </div>
  )
}

export default App