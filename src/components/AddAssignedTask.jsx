import React from 'react'

function AddAssignedTask() {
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


        </form>
      </div>
      

    </div>
  )
}

export default AddAssignedTask
