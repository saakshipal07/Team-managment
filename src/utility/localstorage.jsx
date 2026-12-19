export const admin={
  email:"admin@gmail.com",
  password:"123"
}


export const employees = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    password: "rahul123",
    role: "employee"
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@example.com",
    password: "priya123",
    role: "employee"
  },
  {
    id: 3,
    name: "Amit Patel",
    email: "amit@example.com",
    password: "amit123",
    role: "employee"
  },
  {
    id: 4,
    name: "Neha Singh",
    email: "neha@example.com",
    password: "neha123",
    role: "employee"
  },
  {
    id: 5,
    name: "Riya Gupta",
    email: "riya@example.com",
    password: "riya123",
    role: "employee"
  }
];

export const tasks = [
  {
    id: 101,
    title: "Design Navbar",
    assignedTo: 2,
    status: "pending"
  },
  {
    id: 102,
    title: "Fix UI Bugs",
    assignedTo: 3,
    status: "completed"
  },
  {
    id: 103,
    title: "Create Login Page",
    assignedTo: 2,
    status: "active"
  },
  {
    id: 104,
    title: "Test Application",
    assignedTo: 4,
    status: "failed"
  },
  {
    id: 105,
    title: "Create Dashboard",
    assignedTo: 5,
    status: "pending"
  },
  {
    id: 106,
    title: "Develop Landing Page",
    assignedTo: 3,
    status: "active"
  },
  {
    id: 107,
    title: "Implement Search Functionality",
    assignedTo: 5,
    status: "completed"
  }
];
export const setdata=()=>{
  localStorage.setItem('admin',JSON.stringify(admin))
  localStorage.setItem('employees',JSON.stringify(employees))
  localStorage.setItem('tasks',JSON.stringify(tasks))
  return {admin,employees,tasks}
}

export const getdata=()=>{
  const admindata=JSON.parse(localStorage.getItem('admin'));
  const employeedata=JSON.parse(localStorage.getItem('employees'))
  const taskdata=JSON.parse(localStorage.getItem('tasks'))

  
  return {admindata,employeedata,taskdata}
}

export const initializestorage= ()=>{
  if(localStorage.getItem('employees')===null){
    localStorage.setItem('employees',JSON.stringify(employees))
  } 
   
 if(localStorage.getItem('admin')===null){
    localStorage.setItem('admin',JSON.stringify(admin))
  }

   if(localStorage.getItem('tasks')===null){
    localStorage.setItem('tasks',JSON.stringify(tasks))
  }
}


