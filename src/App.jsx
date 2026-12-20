// import { useState } from 'react'
import { useEffect, useState } from 'react';
import { getdata } from '../src/utility/localstorage';
// // import { initializestorage, setdata } from '../utility/localstorage';
import {initializestorage} from '../src/utility/localstorage';
import AdminDashboard from '../src/Dashboard/AdminDashboard'


import './App.css';
import Login from '../src/Auth/Login'
// import Header from './components/Header';



function App() {
  initializestorage();

  const [isloggin,setIsloggin]=useState('');
  const [head,setHead]=useState('login')
const data =getdata()
const adminemail=data.admindata[0].email
// console.log(admin)

const adminpassword=data.admindata[0].password


const handlesubmit=(e)=>{
  e.preventDefault();
  // console.log(localstorage[0].email)
  if ((e.target.email.value === adminemail ) && (e.target.password.value === adminpassword)){
    
     setIsloggin('admin'); 
     setHead('admin');
     
  }
}
 
  return ( 
     <>
   <div className='bg-gray-400 w-screen h-screen flex flex-col justify-center '> 
     {/* <Header head={head}/> */}

  {!isloggin ?  <Login handlesubmit={handlesubmit} head={head}/>: null}


  { isloggin ==='admin'? <AdminDashboard head={head} />: null}
  </div> 
</>
  

   
  ) 
}

export default App
