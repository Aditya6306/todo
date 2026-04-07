import React, { use } from 'react'
import { useState } from 'react';
import { login, saveLoggedInUser, storeToken } from '../services/AuthService';
import { useNavigate } from 'react-router-dom';

const LoginComponent = () => {
    const[usernameOrEmail, setUsernameOrEmail] = React.useState('');
    const[password, setPassword] = React.useState('');
    const navigate = useNavigate();
    async function handelSubmit(e){
        e.preventDefault();
        const loginRequest = {usernameOrEmail, password};
        console.log(loginRequest);
        await login(loginRequest).then((response) => {
            console.log(response.data);

            const token = 'Basic '+window.btoa(usernameOrEmail + ":" + password);

            storeToken(token);
            saveLoggedInUser(usernameOrEmail);
            navigate("/todos");

            window.location.reload(false);
        }).catch((error) => {
            console.log(error);
        });
        
    }
    return (
        <div>
            <h2>Login Form</h2>
            <form>
                <div className='form-group mb-2 border border-1 border-dark'>
                    <label>UsernameOrEmail:</label>
                    <input type="text" name="usernameOrEmail" value={usernameOrEmail} onChange={(e) => setUsernameOrEmail(e.target.value)} />
                </div>
                <div className='form-group mb-2 border border-1 border-dark'>
                    <label>Password:</label>
                    <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button type="submit" onClick={handelSubmit}>Login</button>
            </form>
        </div>
    )
}

export default LoginComponent