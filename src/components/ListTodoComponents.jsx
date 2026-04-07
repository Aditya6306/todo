import React, { useEffect } from 'react'
import { useState } from 'react'
import { getAllTodos } from '../services/TodoService';
import { useNavigate } from 'react-router-dom';
import { deleteTodo } from '../services/TodoService';
import { completeTodo } from '../services/TodoService';
import { uncompleteTodo } from '../services/TodoService';
import { isUserLoggedIn } from '../services/AuthService';




const ListTodoComponents = () => {



    const [todoList, setTodoList] = useState([]);
    const navigate = useNavigate();


    useEffect(() => {
        fetchTodos();
    }, []);

    async function fetchTodos() {
        try {
            const response = await getAllTodos();
            setTodoList(response.data);
        } catch (error) {
            console.error("Error fetching todos:", error);
        }

    }



    function addNewTodo() {
        navigate('/add-todo');
    }

    function updateTodo(id) {
        navigate(`/update-todo/${id}`);
    }

    async function handleDelete(id) {
        try {
            const response = await deleteTodo(id);
            console.log(response.data);
            // Refresh the todo list after deletion
            fetchTodos();
            // navigate('/todos');
        } catch (error) {
            console.error("Error deleting todo:", error);
        }
    }

    async function HandleCompleteTodo(id) {
        try {
            const response = await completeTodo(id);
            // console.log(re?sponse);
            console.log(response.data);
            // Refresh the todo list after completion
            fetchTodos();
        } catch (error) {
            console.error("Error completing todo:", error);
        }
    }

    async function HandleUnCompleteTodo(id) {
        try {
            const response = await uncompleteTodo(id);
            // console.log(re?sponse);
            console.log(response.data);
            // Refresh the todo list after completion
            fetchTodos();
        } catch (error) {
            console.error("Error completing todo:", error);
        }
    }
    const [isAuth, setIsAuth] = useState(false);

    useEffect(() => {
        setIsAuth(isUserLoggedIn());
    }, []);

    return (
        <div>
            {/* {isAuth && ( */}
                <div>
                    <div>
                        <h2 className='text-center'>Todo List</h2>
                        <button className='btn btn-primary mb-2'
                            onClick={addNewTodo}
                        >Add Todo</button>
                    </div>

                    <table className='table table-striped'>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Completed</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {todoList.map((todo) => (
                                <tr key={todo.id}>
                                    <td>{todo.id}</td>
                                    <td>{todo.title}</td>
                                    <td>{todo.description}</td>
                                    <td>{todo.completed ? 'Yes' : 'No'}</td>
                                    <td>
                                        <button className='btn btn-info' onClick={() => updateTodo(todo.id)}>Update</button>
                                        <button className='btn btn-danger' style={{ marginLeft: '10px' }}
                                            onClick={(id) => handleDelete(todo.id)}
                                        >Delete</button>
                                        <button className='btn btn-success' style={{ marginLeft: '10px' }}
                                            onClick={(id) => HandleCompleteTodo(todo.id)}
                                        >Complete</button>
                                        <button className='btn btn-danger' style={{ marginLeft: '10px' }}
                                            onClick={(id) => HandleUnCompleteTodo(todo.id)}
                                        >Incomplete</button>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            {/* )} */}
        </div>
    )
}


export default ListTodoComponents 