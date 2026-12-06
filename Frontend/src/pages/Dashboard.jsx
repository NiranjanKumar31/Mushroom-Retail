import "../styles/Dashboard.css";
import {useNavigate} from "react-router-dom";

function Dashboard() {

  const navigate=useNavigate();
  function handleLogout(){
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    alert("L0gout successful");
    navigate("/login");

  }
  return (
    <div className="dashboard">
      <h1>This is Dashboard</h1>
      <button on onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;