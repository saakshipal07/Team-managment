import React from 'react'


function Header({head}) {
  return (
  
 <header className='w-full fixed top-0 right-0 left-0 z-10 bg-amber-500 flex items-center justify-between px-4 py-3 
 sm:px-6 sm:py-4 shadow-sm '>
  <h1 className='text-amber-950  text-lg sm:text-2xl font-semibold'>Task Manager</h1>
  <span className='text-base sm:text-xl font-semibold capitalize text-gray-900'>
    {head}
  </span>
 </header>
      
  )
}

export default Header
