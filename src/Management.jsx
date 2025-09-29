import React from 'react'
import Staff from './Staff'
import Student from './Student'

const Management = ({roll,name}) => {
  return (
    <div>
        {roll==='student'?(
            <Student name={name}/>
        ):(
            <Staff name ={name}/>
        )}
    </div>
  )
}
