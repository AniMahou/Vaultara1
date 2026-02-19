import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import "../styles/jobdetails.css";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await API.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchJob();
  }, [id]);

  if (!job) return <p>Loading...</p>;

  const handleApply = () => {
    alert("Application submitted successfully!");
  };

  return (
    <div className="job-details-container">
      <h2>{job.title}</h2>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Type:</strong> {job.type}</p>
      <p><strong>Salary:</strong> {job.salary}</p>
      <p><strong>Status:</strong> {job.status}</p>
      <h3>Description</h3>
      <p>{job.description}</p>
      <h3>Requirements</h3>
      <p>{job.requirements}</p>
      <button onClick={handleApply}>Apply</button>
    </div>
  );
}
