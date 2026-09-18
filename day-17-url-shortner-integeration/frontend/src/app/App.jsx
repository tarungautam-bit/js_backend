import React, { createElement, useState } from 'react'
import axios from 'axios'
import './App.css'
const App = () => {



  const [urls,setUrls] = useState([]);
  const [inputValue,setInputValue]= useState("")
  const [currentUrl,setCurrentUrl] = useState(null);


  async function fetchUrls(){
    const response = await axios.get("http://localhost:5173/api/url")
    // console.log(response);
    setUrls(response.data.data.urls);
  }

  async function createShortUrl(){
    const response = await axios.post('http://localhost:5173/api/url',{
      url:inputValue
    })


   
  
    setCurrentUrl({
      originalUrl:response.data.data.orginalUrl,
      shortCode:response.data.data.shorCode,

    });

   
    setInputValue("");
    fetchUrls();

  }

  async function deleteUrl(id){
    await axios.delete(`http://localhost:5173/api/url/${id}`)
    fetchUrls();
  }

  useState(()=>{
    fetchUrls();
  },[])

  return (
    <main className='p-10 flex flex-col gap-4'>
      <div className="w-full max-w-4xl p-2 flex">
        <input type="text" value={inputValue} onChange={(e)=>setInputValue(e.target.value)}  className='border rounded w-full p-2 flex' placeholder="Enter Url"/>
        <button className="rounded p-2 bg-orange-600 text-white cursor-pointer" onClick={()=>{createShortUrl();}}>Generate</button>
      </div>
      <div className="w-full max-w-4xl p-2">
        
            { currentUrl&&<a href={`http://localhost:3000/${currentUrl.shortCode}`} target='_blank'>{`http://localhost:3000/${currentUrl.shortCode}`}</a>}
        
      </div>
      <div className="w-full max-w-4xl p-2">
        {
          urls.map((val)=>{
            return (
              <div className="border border-neutral-200 p-2 flex gap-8 justify-evenly items-center">
                  <a href={`http://localhost:3000/${val.shortCode}`} target='_blank'>{val.shortCode}</a>
                  <p className='truncate'>{val.originalUrl}</p>
                  <p>{val.clicks}</p>
                  
                  <div className="flex gap-3">
                      <button className="p-2 rounded bg-orange-600 text-white cursor-pointer">COPY</button>
                      <button className="p-2 rounded bg-orange-600 text-white cursor-pointer" onClick = {()=>deleteUrl(val._id)}>DELETE</button> 
                  </div>
              </div>
            )
          })
        }
      </div>
    </main>
  )
}

export default App