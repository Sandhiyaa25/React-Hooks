import React, { useContext, useEffect, useState } from 'react'
import ThemeContext from './ThemeContext'

function Panel() {
    const{theme,setTheme}=useContext(ThemeContext);
    const [count,setCount]=useState(0);

    function countChanged(){
        console.log("Counter updated:",count);
}

useEffect(()=>{
    countChanged();
},[count]);

function showManualMessage(){
    console.log("Manual function executed");

}
function toggleTheme(){
    setTheme(theme === "Light"?"Dark" : "Light");
}
  return (
    <div style={{
        backgroundColor: theme === "Light" ? "#e0cbcb":"#333",
        color: theme === "Light" ? "#000":"#e0cbcb",
        padding :"20px"
    }}>
        <h3>Panel Component</h3>
<p>Current Theme:{theme}</p> 
<button onClick={toggleTheme}>Toggle Theme</button>   
<hr />
<p>Counter:{count}</p>
  <button onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>

      <button onClick={showManualMessage}>
        Manual Function
      </button>
    </div>
  );
}

export default Panel
