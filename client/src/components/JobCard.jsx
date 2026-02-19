import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function JobCard({ job, index }) {
  const navigate = useNavigate();

  const statusColors = {
    Available: "#48bb78",
    "Not Available": "#e53e3e",
    Urgent: "#d69e2e",
  };

  
  return (
    <motion.div
      className="job-card"
      onClick={() => navigate(`/jobs/${job._id}`)}
      whileHover={{ scale: 1.05, boxShadow: "0 12px 25px rgba(0,0,0,0.15)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
    >
      <h4>{job.title}</h4>
      <p className="company">{job.company} - {job.location}</p>
      <p className="type-salary">{job.type} | {job.salary}</p>
      <span
        style={{
          backgroundColor: statusColors[job.status],
          color: "#fff",
          padding: "4px 10px",
          borderRadius: "8px",
          fontSize: "0.85rem",
          fontWeight: "bold",
          marginTop: "0.5rem",
          display: "inline-block"
        }}
      >
        {job.status}
      </span>
    </motion.div>
  );
}
