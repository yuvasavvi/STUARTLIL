import React, { useState } from 'react'

const Theme = () => {
  const [darkTheme,setDarkTheme] = useState(false);
  const colour = darkTheme?'dark':'light';
  const toggle = () => {
    setDarkTheme(!darkTheme)
  }
  return (
    <div className={`container ${darkTheme}`}>
      <div className='content'>
          <h1>{colour} Theme</h1>
          <button className='button' onClick={toggle}></button>
      </div>

    </div>
  )
}

export default Theme