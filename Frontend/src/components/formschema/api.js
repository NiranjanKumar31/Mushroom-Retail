import axios from "axios";
const API = axios.create({
    baseURL: "http://localhost:5001",
    headers:{
        "content-Type" :"application/json"
    }
});
export default API;