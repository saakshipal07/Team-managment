import React, { useEffect, useState } from 'react'
import Addemployeeform from '../components/Addemployeeform'
import { getdata } from '../utility/localstorage'

function AdminDashboard() {
 
  const[employedata,setEmployedata]=useState([])

  const newemployee=()=>{
    console.log("new employee adding")
  
  }
  const newtaskAssign=()=>{
    console.log("Newtask Assigned")
  }
  useEffect(()=>{
    const data=getdata()
    setEmployedata(data.employeedata)
    
  },[])

  

  return (

   <div>
    <div>
      <h2>Admin DashBoard</h2>
    </div>

    <div>
         <button onClick={()=>{
      newemployee()   
    }}>Add new employee</button>
    <button onClick={()=>{
      newtaskAssign()
    }}>Assign task</button>
    </div>
    <div>
      <div>Employee List</div>
      <ul>
        {
         employedata.map((e)=>(
          
            <li> 
              <div>{e.id}</div>
              <div>{e.name}</div>
              <div>{e.email}</div>
              <button>View</button>
            </li>
         

         ))
        }

      </ul>
        {/* {
          employedata.map((e)=>{
            <li> data
              <div className='bg-green-500'>{e.id}</div>
              <div className='bg-blue-600'>{e.name}</div>
              <div>{e.email}</div>
            </li>

          })
        } */}
      
    </div>
    

   </div>
  )
}

export default AdminDashboard;
