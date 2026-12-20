import React from 'react'


function Header({head}) {
  return (
  
 <header className='w-full fixed top-0 right-0 left-0 z-10 bg-amber-500 flex flex-col items-center justify-between px-4 py-3  whitespace-nowrap sm:flex-row
 sm:px-6 sm:py-5 shadow-sm  sm:mb-2'>
  <h1 className='text-amber-950  text-lg sm:text-2xl font-semibold'>Task Manager</h1>
  <span className='text-base sm:text-xl font-semibold capitalize text-gray-900'>
    {head}
  </span>
 </header>
      
  )
}

export default Header
