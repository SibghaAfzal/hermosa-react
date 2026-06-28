import "./Login.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff
} from "react-icons/fi";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const passwordStrength = () => {
    if (password.length < 8) return "Weak";

    const upper = /[A-Z]/.test(password);
    const lower = /[a-z]/.test(password);
    const number = /\d/.test(password);
    const special = /[!@#$%^&*]/.test(password);

    const score = [upper, lower, number, special].filter(Boolean).length;

    if (score === 4) return "Strong";
    if (score >= 2) return "Medium";
    return "Weak";
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      alert("Please fill all fields.");
      return;
    }

    if (passwordStrength() !== "Strong") {
      alert("Password must be Strong.");
      return;
    }

    alert("Login Successful!");

    navigate("/");
  };

  return (
    <section className="login-page">

      <form className="login-card" onSubmit={handleLogin}>

        <h2>Welcome Back</h2>

        <p>Login to continue shopping.</p>

        <div className="input-box">

          <FiUser />

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
          />

        </div>

        <div className="input-box">

          <FiMail />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

        </div>

        <div className="input-box">

          <FiLock />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button
            type="button"
            className="eye"
            onClick={()=>setShowPassword(!showPassword)}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>

        </div>

        <p className={`strength ${passwordStrength().toLowerCase()}`}>
          Password Strength : {passwordStrength()}
        </p>

        <div className="login-options">

          <label>

            <input type="checkbox"/>

            Remember Me

          </label>

          <a href="#">Forgot Password?</a>

        </div>

        <button className="login-btn">
          Login
        </button>
    <div className="register">
  <span>Don't have an account? </span>

  <button
    type="button"
    className="register-link"
    onClick={() => navigate("/register")}
  >
    Register
  </button>
</div>
      </form>

    </section>
  );
}

export default Login;