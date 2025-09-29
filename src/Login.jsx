import React, { useRef } from 'react';

function Login() {
  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = {
      email: emailInputRef.current.value,
      password: passwordInputRef.current.value,
    };

    console.log('Form Data:', formData);

    // Clear input fields
    emailInputRef.current.value = '';
    passwordInputRef.current.value = '';
    
    emailInputRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          ref={emailInputRef}
          required
        />
      </div>
      <div>
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          ref={passwordInputRef}
          required
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}

export default Login;



