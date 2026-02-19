import { useState } from "react";
import { useJobs } from "../context/JobContext";
import { motion } from "framer-motion";

function JobItem({ job }) {
  const { deleteJob, updateStatus, editJob } = useJobs();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(job);

  const handleSave = () => {
    editJob(editData);
    setIsEditing(false);
  };

  return (
    <motion.div
      className="job-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {isEditing ? (
        <>
          <input
            value={editData.company}
            onChange={(e) =>
              setEditData({ ...editData, company: e.target.value })
            }
          />
          <input
            value={editData.role}
            onChange={(e) =>
              setEditData({ ...editData, role: e.target.value })
            }
          />
          <select
            value={editData.status}
            onChange={(e) =>
              setEditData({ ...editData, status: e.target.value })
            }
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Rejected</option>
          </select>
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <h3>{job.company}</h3>
          <p>{job.role}</p>

          <select
            value={job.status}
            onChange={(e) =>
              updateStatus(job.id, e.target.value)
            }
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Rejected</option>
          </select>

          <div className="btn-group">
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={() => deleteJob(job.id)}>Delete</button>
          </div>
        </>
      )}
    </motion.div>
  );
}

export default JobItem;

