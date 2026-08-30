import React from 'react'
import axios from 'axios';
import { useState,useEffect } from 'react'
import NoteCard from './components/NoteCard';

const App = () => {

  const [formValue, setFormValues]=useState({
      title:"",
      description:""
    })


  const [allNotes , setAllNotes] = useState([]);

  const [updateNoteId,setUpdateNoteId]= useState(null)

  const handleChange=(e)=>{
    setFormValues((prev)=>({...prev,[e.target.name]:e.target.value}))
  } 

  const handleSubmit =async(e)=>{
    e.preventDefault();

      if(updateNoteId){
      let res = await axios.put(`http://localhost:3000/notes/${updateNoteId}`,formValue)

      setFormValues({
        title:"",
        description:""
      })

      setUpdateNoteId(null);


    }else{

      let res = await axios.post("http://localhost:3000/notes/create",formValue)

      setFormValues({
        title:"",
        description:""
      })
    }

    

    getAllNotes()
  }


  const getAllNotes = async()=>{
    try{
      let res = await axios.get("http://localhost:3000/notes/allNotes")


      setAllNotes(res.data.data)

    }catch(error){
      console.log(error)
    }
  }


  useEffect(()=>{getAllNotes()},[])

 

  let deleteNote  = async(id)=>{
    try{
      let res = await axios.delete(`http://localhost:3000/notes/${id}`);
      getAllNotes()
    }catch(e){
      console.log(e)
    }
  }

  let noteForUpdate = (note)=>{

    setUpdateNoteId(note._id)
    setFormValues({
      title:note.title,
      description:note.description
    })
  }
  return (
    <div className='h-screen p-5 flex flex-col gap-5'>
       <h1 className='text-3xl font-semibold'>Notes App</h1>
       <form className="w-70  border border-white rounded-xl flex flex-col" onSubmit={handleSubmit}>
          <input onChange={handleChange} value={formValue.title} name="title"className="p-2 outline-none text-xl border border-white rounded" type ="text" placeholder='Title'/>
          <input onChange={handleChange} value={formValue.description} minLength={20} name="description"className="p-2 outline-none text-xl border border-white rounded" type="text" placeholder="description" required/>
          <button className='rounded bg-blue-600 text-white p-2'>{updateNoteId?'Update':'Add'}</button>
       </form>

       <div className='flex gap-4'>
        {
          allNotes.map((val)=><NoteCard key={val._id} note ={val} deleteNote={deleteNote} noteForUpdate={noteForUpdate} updateNoteId={updateNoteId}/>)
        }
       </div>
    </div>
  )
}

export default App