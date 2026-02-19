import { useJobs } from "../context/JobContext";
import { useState } from "react";
import JobItem from "./JobItem";

function JobList() {
  const { jobs } = useJobs();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    const matchSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      status === "All" || job.status === status;

    return matchSearch && matchStatus;
  });

  return (
    <>
      <div className="filters">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {filteredJobs.length === 0 ? (
        <p>No Jobs Found</p>
      ) : (
        filteredJobs.map((job) => (
          <JobItem key={job.id} job={job} />
        ))
      )}
    </>
  );
}

export default JobList;
