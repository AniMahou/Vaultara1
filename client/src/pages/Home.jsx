import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/global.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <motion.div
        className="home-card"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1>Welcome to UniFinder</h1>
        <p>Discover universities around the world and filter your ideal programs.</p>
        <button onClick={() => navigate("/dashboard")}>Go to Dashboard</button>
      </motion.div>
    </div>
  );
}
