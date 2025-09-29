import React, { useEffect, useRef, useState } from 'react'

const Counter1 = () => {
    const [count,setcount] = useState(0);
    const rendercount = useRef(0);
    useEffect(()=>{
        rendercount.current+=1;
    })
  return (
    <div>
        <p>count:usestate:{count}</p>
        <p>render count useref:{rendercount.current} </p>

        <button onClick={()=>setcount(count+1)}>Update</button>
        <p>Hello Mameyy</p>

    </div>
  )
}

export default Counter1