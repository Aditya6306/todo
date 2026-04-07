import React, { use } from 'react'
import { useState, useEffect } from 'react'
import { createTodo } from '../services/TodoService';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { getTodoById } from '../services/TodoService';
import { updateTodo } from '../services/TodoService';


const TodoComponent = () => {
    const[title, setTitle] = useState('');
    const[description, setDescription] = useState('');
    const[completed, setCompleted] = useState(false);
    const navigate = useNavigate();
    const {id} = useParams();

    const [error, setError] = useState({
        title: '',
        description: ''
    });

    function validateForm(){
        let isValid = true;
        const copyError = {...error};
        if(title.trim()){
            copyError.title = '';
        }
        else{
            copyError.title = 'Title is required';
            isValid = false;
        }
        if(description.trim()){
            copyError.description = '';
        }
        else{
            copyError.description = 'Description is required';
            isValid = false;
        }
        setError(copyError);
        return isValid;
    }


    async function saveTodo(e){
        
        
        if(validateForm()){
            e.preventDefault();
            const todo = {title, description, completed};
            if(id){
            //update todo
                try {
                    const response = await updateTodo(id, todo);
                    console.log(response.data);
                    navigate('/todos');
                } catch (error) {
                    console.error('Error updating todo:', error);
                }

            }
            
            else{
                try {
                    const response = await createTodo(todo);
                    console.log(response.data);
                    navigate('/todos');
                } catch (error) {
                console.error('Error creating todo:', error);
                }
            }
        }
        else{
            e.preventDefault();
        }
        
    }

    function pageTitle(){
        if(id){
            return <h2>Update Todo</h2>
        }
        return <h2>Add Todo</h2>
    }

    useEffect(() => {
        if(id){
            //fetch todo by id and set the state
            const fetchTodo = async () => {
                try {
                    const response = await getTodoById(id);
                    const { title, description, completed } = response.data;
                    setTitle(title);
                    setDescription(description);
                    setCompleted(completed);
                } catch (error) {
                    console.error('Error fetching todo:', error);
                }
            };
            fetchTodo();
        }
    }, [id]);




  return (
    <div className='container'>
        <div className='row'>
            <div className='card col-md-6 offset-md-3 offset-md-3'>
                {pageTitle()}
                <div className='card-body'>
                    <form>  
                        <div className='form-group mb-2'>
                            <label className='form-label'>Title:</label>
                            <input
                                type='text'
                                className={`form-control ${error.title ? 'is-invalid' : ''}`}
                                placeholder='Enter title'
                                name='title'
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                            {error.title && <div className='invalid-feedback'>{error.title}</div>}
                        </div>
                        <div className='form-group mb-2'>
                            <label className='form-label'>Description:</label>
                            <input
                                type='text'
                                className={`form-control ${error.description ? 'is-invalid' : ''}`}
                                placeholder='Enter description'
                                name='description'
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                            {error.description && <div className='invalid-feedback'>{error.description}</div>}
                        </div>
                        <div className='form-group mb-2'>
                            <label className='form-label'>Completed:</label>
                            <select className='form-control' value={completed} onChange={(e) => setCompleted(e.target.value )}>
                                <option value={true}>Yes</option>
                                <option value={false}>No</option>
                            </select>
                        </div>

                        <button className='btn btn-success' onClick={(e) => saveTodo(e)} type='submit'>Save</button>

                    </form>
                </div>
            </div>

        </div>
    </div>
  )
}

export default TodoComponent