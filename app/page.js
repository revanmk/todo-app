"use client"
import React, { useState } from 'react'

const page = () => {
  const[title,setTitle]=useState("");
  const[desc,setDesc]=useState("");
  const[mainTask,setMainTask]=useState([]);

  const deleteHandler=(i)=>{
    let copyTask=[...mainTask]
    copyTask.splice(i,1)
    setMainTask(copyTask)
  }

  const submitHandler=(e)=>{
    e.preventDefault()
    setMainTask([...mainTask,{title,desc}])
    setTitle("")
    setDesc("")

  }
  let renderTask=<h2>No Tasks</h2>;
  if(mainTask.length>0){
    renderTask = mainTask.map((t,i)=>{
    return (
      <li key={i} className='flex justify-between items-center'>
        <div className='flex justify-between mb-5 w-1/2'>
        <h5 className='text-2xl font-semibold'>{t.title}</h5>
        <h6 className='text-xl font-semibold'>{t.desc}</h6>
        <button onClick={()=>{deleteHandler(i)}} className='bg-red-400 text-white px-4 py-2 rounded font-bold'>Delete</button>
      </div>
      </li>
    )
  })
  }
  return (
    <>
    <div className='bg-black text-center font-bold text-5xl text-white p-5'><h1>Revan TODO</h1></div>
    <form onSubmit={submitHandler}>
      <input
        type='text'
        className='text-2xl border-zinc-800 border-4 m-8 px-4 py-2'
        placeholder="Enter Task"
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
      />
      <input
        type='text'
        className='text-2xl border-zinc-800 border-4 m-8 px-4 py-2'
        placeholder="Enter Description"
        value={desc}
        onChange={(e)=>{
          setDesc(e.target.value)
        }}  
      />
      <button className='bg-black text-white py-3 px-4 text-2xl rounded-2xl'>Add Task</button>
    </form>
    <hr />
    <div className='bg-slate-200 p-8'>
      <ul>
        {renderTask}
      </ul>
    </div>
    </>
  )
}

export default page