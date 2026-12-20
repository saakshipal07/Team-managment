import React from 'react'




function Addemployeeform({setViewpage}) {
  return (
    <div className=' bg-amber-50 flex flex-col w-[50%] py-8 justify-between items-center gap-8 rounded-xl shadow-md '>
     
        <h1 className='text-xl font-semibold ms:text-3xl'>Employee Details</h1>
    
      <form action="" className='flex flex-col w-full  items-center gap-4 sm:px-5 '>
        <input type="number" placeholder='Enter Employee ID' className ='w-full px-3 py-2 rounded-xl   border border-gray-500 focus:outline-none placeholder:text-black   placeholder:text-xl ' />
        <input type="text"  placeholder='Enter Employee Name ' className ='w-full px-3 py-2 rounded-xl   border border-gray-500 focus:outline-none placeholder:text-black   placeholder:text-xl'/>
        <input type="email" placeholder='Email' className ='w-full px-3 py-2 rounded-xl   border border-gray-500 focus:outline-none placeholder:text-black   placeholder:text-xl'/>
        <textarea name="task" id="AssignTask" placeholder='Assign task here'className ='w-full px-3 py-2 rounded-xl   border border-gray-500 focus:outline-none placeholder:text-black   placeholder:text-xl'></textarea>
        <button className='bg-blue-400 px-5 py-2 rounded-xl text-xl hover:bg-blue-500' onClick={(e)=>{
          e.preventDefault()
          console.log('Addeddddddd')
          {setViewpage('dashboard')}

         
        }} >Add</button>
      </form>

    </div>
  )
}

export default Addemployeeform
