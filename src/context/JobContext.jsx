import { createContext, useContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobs");
    return savedJobs ? JSON.parse(savedJobs) : [];
  });

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (job) => {
    const newJob = { id: uuidv4(), ...job };
    setJobs([newJob, ...jobs]);
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const updateStatus = (id, status) => {
    setJobs(
      jobs.map((job) =>
        job.id === id ? { ...job, status } : job
      )
    );
  };

  const editJob = (updatedJob) => {
  setJobs(
    jobs.map((job) =>
      job.id === updatedJob.id ? updatedJob : job
    )
  );
};

  return (
    <JobContext.Provider value={{ jobs, addJob, deleteJob, updateStatus, editJob }}>
      {children}
    </JobContext.Provider>
    
  );
};

export const useJobs = () => useContext(JobContext);
