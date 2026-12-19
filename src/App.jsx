// import { useState } from 'react'
import { useState } from 'react';
import { getdata } from '../src/utility/localstorage';
// // import { initializestorage, setdata } from '../utility/localstorage';
import {initializestorage} from '../src/utility/localstorage';
import AdminDashboard from '../src/Dashboard/AdminDashboard'


import './App.css';
import Login from '../src/Auth/Login'



function App() {
  initializestorage();

  const [isloggin,setIsloggin]=useState('');
const data =getdata()
const adminemail=data.admindata[0].email
// console.log(admin)

const adminpassword=data.admindata[0].password


const handlesubmit=(e)=>{
  e.preventDefault();
  // console.log(localstorage[0].email)
  if ((e.target.email.value === adminemail ) && (e.target.password.value === adminpassword)){
    
     setIsloggin('admin'); 
     
  }
}

  return ( 
 <>
  {!isloggin ? <Login handlesubmit={handlesubmit}/>: null}


  { isloggin ==='admin'? <AdminDashboard/>: null}

  
 </>
   
  ) 
}

export default App
