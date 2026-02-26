import React from 'react'
import Department from './Department';

function Employee() { 
const empName="sandhiya";
const empId=130120260014;
const deptName="Full stack";
const deptId="wave2";
  return (
    <div>
<h3>Employee Detail 
</h3> 
<Department ename={empName} eid={empId} dname={deptName} deptid={deptId} />     
    </div>
  ); 
}

export default Employee; 