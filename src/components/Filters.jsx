import { useState } from "react";
import { useJobs } from "../context/JobContext";

function Filters() {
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
    <div className="filters">
      <input
        type="text"
        placeholder="Search by company or role"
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

      <p>Total Results: {filteredJobs.length}</p>
    </div>
  );
}

export default Filters;
