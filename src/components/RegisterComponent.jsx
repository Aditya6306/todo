import React, { useState } from 'react'
import { register } from '../services/AuthService';

const RegisterComponent = () => {

    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handelSubmit(e){
        e.preventDefault();
        const user = {name, username, email, password};
        console.log(user);
        register(user).then((response) => {
            console.log(response.data);
        }).catch((error) => {
            console.error("Error registering user:", error);
        })
    };

  return (
    <div>
      <h2>Registration Form</h2>
      <form>
        <div className='form-group mb-2 border border-1 border-dark'>
          <label>Name:</label>
          <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className='form-group mb-2 border border-1 border-dark'>
          <label>Username:</label>
          <input type="text" name="username" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div className='form-group mb-2 border border-1 border-dark'>
          <label>Email:</label>
          <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className='form-group mb-2 border border-1 border-dark'>
          <label>Password:</label>
          <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit" onClick={(e) => handelSubmit(e)}>Register</button>
      </form>
    </div>
  )
}

export default RegisterComponent