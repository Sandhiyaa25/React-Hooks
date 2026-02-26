import React from 'react'

function Company({ename, eid, dname, deptid}) {
  return (
    <div>
        <h3>Company Component</h3>
        <p>Employee Name:{ename}</p>
        <p>Employee Id:{eid}</p>
        <p>Department Name:{dname}</p>
        <p>department Id:{deptid}</p>
    </div>
  )
}

export default Company
