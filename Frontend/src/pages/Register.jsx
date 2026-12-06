
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerschema } from "../components/formschema/registerschema";
import "../styles/Register.css";
import API from "../components/formschema/api";


function Register() {
  const navigate = useNavigate();

  const {
    register,handleSubmit,formState: { errors }} = useForm({
    resolver: zodResolver(registerschema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      age: ""
    }
  });
  


   async function onSubmit(data) {
    try{
      const response = await API.post(
        "/api/users/register",
        data
      );
      if(response.data.success ===true){
        alert("registration successful");
        navigate("/login");
      }
    } catch(error){
      alert(
        error.response?.data?.message || 
        "Registration failed"
      );
    }
  }

  return (
    <div className="register-page">
      <div className="register-decoration">
        <h1>Mushroom Retail Management</h1>
        <p>Manage your mushroom retail business efficiently with a simple management system.</p>
      </div>
       
      <div className="register-form-section">
        <form className="register-card" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-heading">
            <span className="form-tag">GET STARTED</span>
            <h2>Create Account</h2>
            <p>Enter your details to register.</p>
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your full name" {...register("name")} />
            {errors.name && <p className="error-message">{errors.name.message}</p>}
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" {...register("email")} />
            {errors.email && <p className="error-message">{errors.email.message}</p>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Create a password" {...register("password")} />
            {errors.password && <p className="error-message">{errors.password.message}</p>}
          </div>

          <div className="form-group">
            <label>Age</label>
            <input type="number" placeholder="Enter your age" {...register("age")} />
            {errors.age && <p className="error-message">{errors.age.message}</p>}
          </div>

          <button type="submit" className="auth-button">Create Account</button>

          <p className="auth-footer">Already have an account? <Link to="/login">Login</Link></p>
        </form>
      </div>
    </div>
  );
}

export default Register;
