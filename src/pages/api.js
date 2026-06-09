// api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/",
  withCredentials: true
});


API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
 console.log("TOKEN SENT:", token); 
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});
API.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // call refresh route
        const res = await API.post("/auth/refresh");

        const newAccessToken = res.data.accessToken;

        // store new token
        localStorage.setItem("token", newAccessToken);

        // attach new token
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return API(originalRequest); // retry original request
      } catch (err) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);
export default API;