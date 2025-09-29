import React from 'react'

export const Form = () => {
    
  return (
    <div>
        <form>
        <label>
            <input type='email' id='email' name='email' placeholder='enter email'/><br/>
            <input type='password' id='password'name='password'placeholder="enter password"/><br/>
            <button type='submit'>submit</button>

        </label>
        </form>
    </div>
  )
}
