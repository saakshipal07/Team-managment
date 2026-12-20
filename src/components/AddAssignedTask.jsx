import React from 'react'

function AddAssignedTask({setViewpage}) {
  return (
    <div>
      <div>
              <h1>Assigne Task here</h1>
      </div>
      <div>
        <form action="">
          <label htmlFor="">Employee ID</label>
          <input type="number" placeholder='Enter Employee ID'/>
           <label htmlFor="">Assign To</label>
           <input type="text"  placeholder='Assign To'/>
           <label htmlFor="">Description</label>
           <textarea name="Description" id="describe">
           
           </textarea>
           <button className='bg-green-400 px-5 py-2 ' onClick={()=>{
            {setViewpage('dashboard')}
           }}>Add Task</button>


        </form>
      </div>
      

    </div>
  )
}

export default AddAssignedTask
