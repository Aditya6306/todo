import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ListTodoComponents from './components/ListTodoComponents'
import TodoComponent from './components/TodoComponent'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RegisterComponent from './components/REgisterComponent'
import LoginComponent from './components/LoginComponent'
import { useNavigate } from 'react-router-dom'
import { isUserLoggedIn } from './services/AuthService'
import { Navigate } from 'react-router-dom';

function App() {
  const navigate = useNavigate();

    function AuthenticatedRoute({ children }) {
        if (!isUserLoggedIn()) {
          return <Navigate to="/" />;
        }
        return children;
    }

      function handleRegister(){
        navigate('/register');
      }
      function handleLogin(){
        navigate('/login');
      }
      const [isAuth, setIsAuth] = useState(false);

      useEffect(() => {
        setIsAuth(isUserLoggedIn());
      }, []); 



  return (
    <>
    
      <div>
        
        <h1>Todo App</h1>
        {
            !isAuth && 
            <div>
                <button onClick={handleRegister}>Register</button>
                <button onClick={handleLogin}>Login</button>
            </div>
        }
        
      </div>
      <Routes>
        <Route path='/' element={<LoginComponent />} />
        <Route path='/todos' element={
          <AuthenticatedRoute>
            <ListTodoComponents />
          </AuthenticatedRoute>
        } />
        <Route path='/add-todo' element={ 
          <AuthenticatedRoute>
            <TodoComponent />
          </AuthenticatedRoute>
        } />
        <Route path='/update-todo/:id' element={
          <AuthenticatedRoute>
            <TodoComponent />
          </AuthenticatedRoute>
        } />
        <Route path='/register' element={<RegisterComponent />} />
        {
           <Route path='/login' element={<LoginComponent />} /> 
        }
      </Routes>
    
      
    </>
  )
}

export default App
