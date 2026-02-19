import { motion } from "framer-motion";
import "../styles/dashboard.css";

export default function Sidebar() {
  return (
    <motion.div
      className="sidebar"
      initial={{ x: -200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <ul>
        <li>Dashboard</li>
        <li>Transactions</li>
        <li>Analytics</li>
        <li>Settings</li>
      </ul>
    </motion.div>
  );
}
