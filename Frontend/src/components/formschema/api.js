import axios from "axios";
const API = axios.create({
    baseURL: "https://mushroom-retail-vdvc.vercel.app/",
    headers:{
        "content-Type" :"application/json"
    }
});
export default API;