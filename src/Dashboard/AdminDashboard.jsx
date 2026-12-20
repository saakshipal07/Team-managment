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
   <div>
    <div>
      <h2>Admin DashBoard</h2>
    </div>

    <div>
         <button onClick={()=>{
          setViewpage('Addnewemployee') 
    }}>Add new employee</button>

    <button onClick={()=>{
      setViewpage('AssignNewtask')
    }}>Assign task
    </button>
    </div>

    <div>
      <div>Employee List</div>
      <ul>
        {
         employedata.map((e,idx)=>(
            <li key={idx}> 
              <div>{e.id}</div>
              <div>{e.name}</div>
              <div>{e.email}</div>
              <button onClick={()=>{
                setViewpage('EmployeeDashboard')
                setSelectdata(e)
                newtaskAssign()
              }}>
                view
              </button>
            </li>
         )) }
      </ul>
      
    </div>

      {viewpage==='Addnewemployee' && <Addemployeeform/>}
       {viewpage ==='AssignNewtask' && <AddAssignedTask/>}
       {viewpage ==='EmployeeDashboard' && selectdata && <EmployeeDashboard employ={selectdata}/> }

  

   </div>
 
   
   
   </>
  )
 

}

export default AdminDashboard;
