import axios from "axios";
import { getToken } from "./AuthService";

const BASE_REST_API_URL = "http://localhost:8080/api/todos";

axios.interceptors.request.use(function (config) {
    config.headers['Authorization'] = getToken();
    return config;
  }, function (error) {
    // Do something with request error
    return Promise.reject(error);
  });


export const getAllTodos = () => {
    return axios.get(BASE_REST_API_URL);
}

export const createTodo = (todo) => {
    return axios.post(BASE_REST_API_URL, todo);
}

export const getTodoById = (id) => {
    return axios.get(`${BASE_REST_API_URL}/${id}`);
}

export const updateTodo = (id, todo) => {
    return axios.put(`${BASE_REST_API_URL}/${id}`, todo);
}

export const deleteTodo = (id) => {
    return axios.delete(`${BASE_REST_API_URL}/${id}`);
}

export const completeTodo = (id) => {
    return axios.patch(`${BASE_REST_API_URL}/${id}/complete`);
}

export const uncompleteTodo = (id) => {
    return axios.patch(`${BASE_REST_API_URL}/${id}/uncomplete`);
}