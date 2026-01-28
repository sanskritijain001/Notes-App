import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [task, setTask] = useState([]);

  const submitHandler = (elem) => {
    elem.preventDefault();
    const copyTask = [...task];
    console.log(copyTask);
    copyTask.push({title, details});
    setTask(copyTask);

    setTitle('');
    setDetails('');
  }

  const deleteNote= (idx)=>{
    const copyTask= [...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
  }

  return (
    <div className='h-screen bg-black text-white flex flex-col lg:flex-row'>
      <form onSubmit={(elem)=>{
      
        submitHandler(elem);
      }} className='flex flex-col w-full lg:w-1/2 gap-4 p-10'>
          <h1 className='text-4xl font-bold'>Add Notes</h1>

{/* input for title */}
          <input 
            type="text" 
            placeholder="Enter note heading" 
            className='px-5 font-medium outline-none w-full py-2 border-2 rounded'
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            />

          {/* details input */}
          <textarea 
          type="text" 
          placeholder='Write details'
          className='px-5 w-full font-medium  h-36 py-2 border-2 rounded'
          value={details}
          onChange={(e)=>setDetails(e.target.value)}
          />


          <button 
          className='bg-white font-medium w-full active:scale-95 outline-none text-black px-5 py-2  rounded'
          >
            Add Notes
            </button>
      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='gap-5 flex flex-wrap items-start justify-start mt-5 overflow-auto'>
          {task.map(function(elem,idx){
            return  <div 
            key={idx} 
            style={{
                backgroundImage: "url('https://cdn1.vectorstock.com/i/1000x1000/08/10/blank-notepad-icon-vector-10360810.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
           className="flex flex-col justify-between items-start relative h-72 w-62 bg-cover rounded-2xl text-black px-8 py-10 pt-9 pb-5 bg-white break-all  ">
              <div>
                <h3 className=' leading-tight text-2xl px-2 font-black ' >{elem.title}</h3>
                <p className='mt-2 leading-tight font-semifold text-lg px-2 text-gray-600 '>{elem.details}</p>
              </div>
              <button 
              onClick={() =>{
                deleteNote(idx);
              }} 
              className="rounded font-bold py-0.5 cursor-pointer active:scale-95 w-full bg-red-500 text-white">Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App


