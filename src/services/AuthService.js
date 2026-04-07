import axios from "axios";


const AUTH_REST_API_URL = "http://localhost:8080/api/auth";

export const register = (user) => {
    return axios.post(`${AUTH_REST_API_URL}/register`,  user);
}

export const login = (loginRequest) => {
    return axios.post(`${AUTH_REST_API_URL}/login`, loginRequest);
}

export const storeToken = (token) => {
    localStorage.setItem("token", token);
}

export const getToken = () => {
    return localStorage.getItem("token");
}

export const saveLoggedInUser = (username) => {
    sessionStorage.setItem("authenticatedUser", username);
}

export const isUserLoggedIn = () => {
    const user = sessionStorage.getItem("authenticatedUser");
    return user !== null;
}

export const getLoggedInUser = () => {
    const user = sessionStorage.getItem("authenticatedUser");
    if(user === null) return '';
    return user;
}