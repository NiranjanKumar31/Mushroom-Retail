import "../styles/Dashboard.css";
import {useNavigate} from "react-router-dom";
import API from "../components/formschema/api"

function Dashboard() {

  const navigate=useNavigate();
  function handleLogout(){
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    alert("L0gout successful");
    navigate("/login");

  }
  
  async function handleGetProfile() {
    try{
      const token =sessionStorage.getItem("token");
      const response =await API.get(
        "/api/users/profile",
        {
          headers:{
            Authorization: `Bearer ${token}`
          }
        }
      ); 
      console.log("Profile:",response.data);
    }catch(error){
      console.log(error.response?.data?.message || error.message);
    }
    
  }
 



  return (
    <div className="dashboard">
      <h1>This is Dashboard</h1>

       <button onClick={handleGetProfile}>
         Get My Profile
       </button>
      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;