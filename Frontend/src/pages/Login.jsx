
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../components/formschema/api";
import { loginschema } from "../components/formschema/loginschema";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(loginschema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

   async function onSubmit(data) {
    try{
      const  response =await API.post(
        "/api/users/login",
        data
      );

    
    if (response.data.success ===true){
      sessionStorage.setItem(
        "token",
        response.data.token
      );

      sessionStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert("Login Successful");
      navigate("/dashboard");
    }
  }catch(error){
    alert(
      error.response?.data?.message ||
      "Login failed"
    );
  }
}

  return (
    <div className="login-page">
      <div className="login-decoration">
        <h1>Welcome Back!</h1>
        <p>Access your Mushroom Retail Management account and manage your business.</p>
      </div>

      <div className="login-form-section">
        <form className="login-card" onSubmit={handleSubmit(onSubmit)}>
          <div className="login-heading">
            <span className="login-tag">WELCOME BACK</span>
            <h2>Login</h2>
            <p>Enter your account details below.</p>
          </div>

          <div className="login-form-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" {...register("email")} />
            {errors.email && <p className="login-error">{errors.email.message}</p>}
          </div>

          <div className="login-form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" {...register("password")} />
            {errors.password && <p className="login-error">{errors.password.message}</p>}
          </div>

          <button type="submit" className="login-button">Login</button>

          <p className="login-footer">Don't have an account? <Link to="/">Register</Link></p>
        </form>
      </div>
    </div>
  );
}

export default Login;