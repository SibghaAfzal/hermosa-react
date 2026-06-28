import "./Register.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff
} from "react-icons/fi";
import { toast } from "react-toastify";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const passwordStrength = () => {
    const password = user.password;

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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !user.username ||
      !user.email ||
      !user.password ||
      !user.confirmPassword
    ) {
      toast.error("Fill all fields");
      return;
    }

    if (user.password !== user.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (passwordStrength() !== "Strong") {
      toast.error("Password must be strong");
      return;
    }

    toast.success("Account created successfully!");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <section className="register-page">

      <form className="register-card" onSubmit={handleSubmit}>

        <h2>Create Account</h2>

        <div className="input-box">
          <FiUser />
          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
          />
        </div>

        <div className="input-box">
          <FiMail />
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
          />
        </div>

        <div className="input-box">
          <FiLock />

          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button
            type="button"
            className="eye"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>

        <div className="input-box">
          <FiLock />

          <input
            type={showPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
          />
        </div>

        <p className={passwordStrength().toLowerCase()}>
          Password Strength: {passwordStrength()}
        </p>

        <button className="register-btn">
          Create Account
        </button>

        <p className="already">
          Already have an account?

          <Link to="/login"> Login</Link>
        </p>

      </form>

    </section>
  );
}

export default Register;