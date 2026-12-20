import React, { useEffect, useState } from 'react'
import Addemployeeform from '../components/Addemployeeform';
import AddAssignedTask from '../components/AddAssignedTask';
import EmployeeDashboard from './EmployeeDashboard';
import { getdata } from '../utility/localstorage'
import Header from '../components/Header';

function AdminDashboard({head}) {
 
  const[employedata,setEmployedata]=useState([])
  const[viewpage,setViewpage]=useState('');
  const [selectdata,setSelectdata]=useState('')

  const newemployee=(e)=>{
   console.log(e)
  
  }
  const newtaskAssign=()=>{
    console.log("Newtask Assigned")
   
  }
  useEffect(()=>{
    const data=getdata()
    setEmployedata(data.employeedata)
    
  },[])

  return (
<>
<Header head={head}/>
   <div className='min-h-[calc(100vh-64px)] w-full flex flex-col items-center px-4 gap-7 md:px-5 py-15 sm:px-6   ' >
    <div className='bg-gray-400 w-full flex flex-col sm:flex-row  justify-center items-center gap-4 sm:gap-9 p-4 rounded-xl shadow-2xl border border-gray-600' >
         <button onClick={()=>{
          setViewpage('Addnewemployee') 
    }} className='bg-blue-200 px-1 py-2 rounded-xl h-[80px] w-[150px] text-2xl font-semibold'>Add new employee</button>

    <button onClick={()=>{
      setViewpage('AssignNewtask')
    }} className='bg-blue-200 px-1 py-2 rounded-xl h-[80px] w-[150px] text-2xl font-semibold'>Assign task
    </button>
    </div>

    {viewpage==='Addnewemployee' && <Addemployeeform/>}
       {viewpage ==='AssignNewtask' && <AddAssignedTask/>}
       {viewpage ==='EmployeeDashboard' && selectdata && <EmployeeDashboard employ={selectdata}/> }


    <div className='bg-gray-500 px-5 flex flex-col items-center gap-2 rounded-2xl'>
      <div className=' text-3xl  text-amber-100  font-semibold text-center'>Employee List</div>
     
      <ul className=' ' >
        {
         employedata.map((e,idx)=>(
            <li key={idx} className=' bg-gray-400 border border-gray-600  flex flex-col justify-between items-center gap-1 mb-2  font-medium sm:flex-row text-xl'> 
              <div>{e.id}</div>
              <div>{e.name}</div>
              <div className=' break-all'>{e.email}</div>
              <button onClick={()=>{
                setViewpage('EmployeeDashboard')
                setSelectdata(e)
                newtaskAssign()
              }} className='bg-gray-300 px-5 py-2 hover:bg-gray-400 text-xl rounded-xl transition-colors cursor-pointer'>
                view
              </button>
            </li>
         )) }
      </ul>
     
      
    </div>

      {/* {viewpage==='Addnewemployee' && <Addemployeeform/>}
       {viewpage ==='AssignNewtask' && <AddAssignedTask/>}
       {viewpage ==='EmployeeDashboard' && selectdata && <EmployeeDashboard employ={selectdata}/> } */}

  

   </div>
 
   
   
   </>
  )
 

}

export default AdminDashboard;
