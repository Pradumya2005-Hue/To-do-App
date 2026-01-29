import React, { useState } from 'react'
import Create from './components/Create';
import Read from './components/Read';

const App = () => {
  const [todos, settodos] = useState([
    {id:1,title:"To-do",isCompleted:false},
    
  ])
  return (
    <div className='text-white flex md:flex-col flex-row  p-10   w-screen h-screen bg-gray-700 '>
      <Create  todos={todos} settodos={settodos}/>
<hr />
<Read todos={todos} settodos={settodos}/>

    </div>
  )
}

export default App