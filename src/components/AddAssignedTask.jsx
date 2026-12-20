import React from 'react'

function AddAssignedTask({setViewpage}) {
  return (
    <div className=' bg-gray-100 rounded-2xl flex w-[50%] flex-col items-center gap-8 px-5 py-8 '>
     
              <h1 className='text-4xl text-center font-semibold '>Assigne Task here</h1>
   
      
        <form action="" className=' w-full flex flex-col  py-5 sm:px-10 gap-4 '>
          <label htmlFor="" className='text-3xl'>Employee ID</label>
          <input type="number" placeholder='Enter Employee ID' className='w-full px-5 py-2  border border-gray-600 rounded-xl focus:outline-none placeholder:text-2xl placeholder:text-gray-900'/>
           <label htmlFor="" className='text-3xl'>Assign To</label>
           <input type="text"  placeholder='Assign To' className='w-full px-5 py-2  border border-gray-600 rounded-xl focus:outline-none placeholder:text-2xl placeholder:text-gray-900'/>
           <label htmlFor="" className='text-3xl'>Description</label>
           <textarea name="Description" id="describe"  placeholder ='Enter task here'className='w-full px-5 py-2  border border-gray-600 rounded-xl focus:outline-none placeholder:text-2xl placeholder:text-gray-900' >
           
           </textarea>
           <button className='bg-green-400 py-5 rounded-2xl text-2xl hover:bg-green-600' onClick={()=>{
            {setViewpage('dashboard')}
           }}>Add Task</button>


        </form>
      </div>
      

   
  )
}

export default AddAssignedTask
