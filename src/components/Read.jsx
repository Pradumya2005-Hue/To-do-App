import React from 'react'
import { nanoid } from 'nanoid';

const Read = (props) => {
    const todos =props.todos
    const settodos =props.settodos
    const DeleteHandler = (id) => {
    const filtertodo =todos.filter(todo => todo.id != id);
    settodos(filtertodo)
}
    const Rendertodos = todos.map(todo => {
  return (
  <li className='mb-1 flex justify-between items-center p-4 bg-gray-900 rounded' key={todo.id}><span className='  font-thin text-xl'>{todo.title}</span> | <span className='text-red-800 cursor-pointer pr-1' onClick={() => DeleteHandler(todo.id)}>Delete</span>
  </li>)
})  
  return (
    <div className='w-[40%] p-10 '>
        <h1 className='mb-10 text-center text-4xl font-thin '><span className='text-orange-600'>Pending </span>Todos</h1>
<ol>{Rendertodos}</ol>
</div>
  )
}

export default Read 