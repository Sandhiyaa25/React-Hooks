import React from 'react'
import Company from './Company';

function Department(props) {
    const{ename,eid,dname,deptid} =props;

  return (
    <div>
      <h3>Department Component</h3>
      <Company ename={ename}
      eid={eid} dname={dname} deptid={deptid}/>
    </div>
  )
}

export default Department
