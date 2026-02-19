import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../api/axios";
import "../styles/auth.css";


export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const res = await API.post("/auth/register", form);
        console.log("Registration response:", res.data);
        navigate("/");
      } catch (err) {
        console.error("Registration error:", err.response || err);
        alert("Registration failed");
      }
      
  };

  return (
    <div className="auth-container">
      <motion.form
        className="auth-card"
        onSubmit={handleSubmit}
        initial={{ x: 200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
      >
        <h2>Register</h2>

        <input
          type="text"
          placeholder="Name"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button type="submit">Register</button>

        <p>
          Already have an account? <Link to="/">Login</Link>
        </p>
      </motion.form>
    </div>
  );
}