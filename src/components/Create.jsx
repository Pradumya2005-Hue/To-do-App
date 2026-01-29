import React from 'react'
import { useState } from 'react'
import { nanoid } from 'nanoid';
const Create = (props) => {
    const todos =props.todos
    const settodos =props.settodos
    const [title, settitle] = useState("")
    const SubmitHandler = (e) => {
  e.preventDefault()
  const newtodo ={
    id:nanoid(),
    title:title,
    isCompleted:false,
  }
  console.log(newtodo);
  let copytodos = [...todos]
  copytodos.push(newtodo)
  settodos(copytodos) 
  // settodos([...todos,newtodo])
  settitle("")
}

  return (
    <div className=' w-[60%] p-10 '>
        <h1 className='mb-10 text-center text-4xl font-thin'>Set <span className='text-1xl font-bold text-blue-500'>Reminder</span> For Tasks</h1>
<form onSubmit={SubmitHandler}>
  <input 
  className='border-b w-full text-1xl font-thin p-2 outline-none'
  onChange={(e) => settitle(e.target.value)}
  value={title}
  type="text" 
  placeholder='Enter the Task'/> <br />
   <br />
 
  <button className='text-xl px-10 py-2 border rounded mt-5'>Submit</button>
</form>
    </div>
  )
}

export default Create