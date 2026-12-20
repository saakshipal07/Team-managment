import React from 'react'

function EmployeeDashboard(props) {
  console.log({props})
  return (
    <div>
      <h1>Employee Dashboard</h1>
      <button className='px-3 py-2 bg-amber-300 text-xl' onClick={(e)=>{
        e.preventDefault()
        props.setViewpage("dashboard")

      }}>Back</button>
    </div>
  )
}

export default EmployeeDashboard
