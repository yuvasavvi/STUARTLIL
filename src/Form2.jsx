import React, { useState } from 'react'

export const Form1 = () => {
    const[email,setemail]=useState("");
    const[password,setpassword]=useState("");
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log({email,password})
        setemail(" ");
        setpassword(" ");
    }
  return (
    <div><form onSubmit={handleSubmit}>
        <label>
            <input type='email' id='email' name='email' placeholder='enter email'value={email} onChange={(e)=>setemail(e.target.value)}/><br/>
            <input type='password' id='password'name='password'placeholder="enter password"value={password} onChange={(e)=>setpassword(e.target.value)}/><br/>
            <button type='submit'>submit</button>

        </label>
        </form>
    </div>
  );
}
