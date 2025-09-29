import React from 'react'

function Santo(first) {
  const product = props.products;
  return (
  <div>
        <h1>welcome to head file</h1>
        <ul>
            {
            product.map((item,index)=>(

                <li key={index}>{item}</li>
            ))     }

        </ul>
        
    </div>

  )
}

export default Santo