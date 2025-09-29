import React from 'react'
import Admin from './Admin'
import Patient from './Patient'
import Doctor from './Doctor'

const Administration = ({name,role}) => {
  if(role==='doctor'){
    return <Doctor name={name} role={role}/>
  }
  else if(role==='patient'){
    return <Patient name={name} role={role}/>
  }
  else if(role==='admin'){
    return <Admin name={name} role={role}/>
  }
}

export default Administration