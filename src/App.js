import React, { useState } from 'react'
import Employee from './Components/Employee'
import ThemeContext from './Task2/ThemeContext';
import Home from './Task2/Home';

function App() {
  const[task,setTask] =useState(1); //For toggle between tasks

  const[theme,setTheme]=useState("Light");//useState for Task 2


  return (
    <div>
      <h2>Select Task to Display</h2>
      <button onClick={()=>setTask(1)}>
        Show Task 1(Employee)
      </button>

      <button onClick={()=>setTask(2)}>
        Show Task 2 (Theme) 
      </button>
      <hr/>
   {task===1 && <Employee/>}
   {task === 2 && (
    <ThemeContext.Provider value={{theme,setTheme}}>
      <Home />
    </ThemeContext.Provider>
   )

   }
    </div> 
  )
}

export default App
