const router = require("express").Router();
const jobs = require("../data/jobs.json");

// GET all jobs with filters
router.get("/", (req, res) => {
    console.log("QUERY:", req.query);

    let filteredJobs = jobs;
  
    const { status, type, location, company } = req.query;
  
    console.log("Before filter:", filteredJobs.length);
  
    if (status && status !== "") {
    filteredJobs = filteredJobs.filter(
        (job) => job.status.toLowerCase() === status.toLowerCase()
    );
    }

    if (type && type !== "") {
    filteredJobs = filteredJobs.filter(
        (job) => job.type.toLowerCase() === type.toLowerCase()
    );
    }

  

  if (location) {
    filteredJobs = filteredJobs.filter((job) =>
      job.location.toLowerCase().includes(location.toLowerCase())
    );
  }

  if (company) {
    filteredJobs = filteredJobs.filter((job) =>
      job.company.toLowerCase().includes(company.toLowerCase())
    );
  }

  res.json(filteredJobs);
});


// GET single job
router.get("/:id", (req, res) => {
  const job = jobs.find((j) => j._id === req.params.id);

  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  res.json(job);
});


module.exports = router;
