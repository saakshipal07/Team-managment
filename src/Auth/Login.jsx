import React, { useContext } from 'react'
// import { localstorage } from '../utility/localstorage'
// import AdminDashboard from '../Dashboard/AdminDashboard'
// import Taskcont,{Taskcontext}  from './context/Taskcontext'
import Header from '../components/Header'



function Login( props) {
  console.log(props)
  
 

  return (
    <>
  
     <Header head={props.head}/>
     
    <div className='Logincontext  w-full min-h-[calc(100vh-64px)]    flex flex-col justify-center    items-center  '>
      <div className=' bg-amber-100 w-full max-w-sm  flex items-center flex-col px-6 py-8 gap-5 rounded-xl shadow-lg'>
      <h2 className='text-xl font-semibold'>Login Here</h2>
      <form action="" onSubmit={props.handlesubmit} className='w-full flex flex-col items-center gap-5  rounded-xl  '  >
        <input type="email" name="Email" id="email"  placeholder='Enter Email' className='border-1  w-full  px-3 py-2 rounded-md border-gray-500 focus:outline-none'/>
        <input type='password' id='password' placeholder='Password' className='border-1   w-full  px-3 py-2 rounded-md border-gray-500 focus:outline-none '/>
        <button className=' w-full py-2 mt-1 font-medium   rounded-md bg-amber-400 hover:bg-amber-500 trasnsition-color cursor-pointer '>submit</button>
      </form>
       </div>
    </div>
      </>
  )
}

export default Login
