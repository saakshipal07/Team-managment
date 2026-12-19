import React, { useContext } from 'react'
// import { localstorage } from '../utility/localstorage'
// import AdminDashboard from '../Dashboard/AdminDashboard'
// import Taskcont,{Taskcontext}  from './context/Taskcontext'



function Login( {handlesubmit}) {
 

  return (
    <div className='Logincontext  bg-gray-400 w-80 h-60 flex flex-col justify-center item-center'>
      <form action="" onSubmit={handlesubmit}>
        <input type="email" name="Email" id="email"  placeholder='Enter Email'/>
        <input type='password' id='password' placeholder='Password'/>
        <button>submit</button>
      </form>
    </div>
  )
}

export default Login
