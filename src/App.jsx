import React, { useEffect } from 'react'
import { GlobalContext } from './GlobalContext'

function App(){
  const {count,setCount} = useContext(GlobalContext)
  useEffect(() => {
    console.log("From useEffect")
  },[count])

  return (
    <div>
      <Button count ={count}/>
      <button onClick={()=> {setCount(count+1)
       }}>Great</button>
    </div>
  )
}

