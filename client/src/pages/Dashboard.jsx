import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import JobCard from "../components/JobCard";
import Filter from "../components/Filter";
import Footer from "../components/Footer";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({});

  const fetchJobs = async () => {
    try {
      const query = new URLSearchParams(filters).toString();
      console.log(query);
      const res = await API.get(`/jobs?${query}`);
      setJobs(res.data);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  return (
    <>
      <Navbar />
      <motion.div
        className="dashboard-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="dashboard-filters"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Filter filters={filters} setFilters={setFilters} />
        </motion.div>

        <motion.div
          className="dashboard-main"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {jobs.length > 0 ? (
            jobs.map((job, index) => (
              <JobCard key={job.id} job={job} index={index} />
            ))
          ) : (
            <p style={{ gridColumn: "1/-1", textAlign: "center", color: "#4a5568" }}>
              No jobs found
            </p>
          )}
        </motion.div>
      </motion.div>
      <Footer />
    </>
  );
}
