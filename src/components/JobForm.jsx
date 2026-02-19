import { useState } from "react";
import { useJobs } from "../context/JobContext";
import { toast } from "react-toastify";

function JobForm() {
  const { addJob } = useJobs();

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "Applied",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.company || !formData.role) {
      toast.error("Please fill all fields");
      return;
    }

    addJob(formData);
    toast.success("Job Added Successfully");

    setFormData({
      company: "",
      role: "",
      status: "Applied",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="job-form">
      <input  
        type="text"
        placeholder="Company Name"
        value={formData.company}
        onChange={(e) =>
          setFormData({ ...formData, company: e.target.value })
        }
      />

      <input
        type="text"
        placeholder="Role"
        value={formData.role}
        onChange={(e) =>
          setFormData({ ...formData, role: e.target.value })
        }
      />

      <select
        value={formData.status}
        onChange={(e) =>
          setFormData({ ...formData, status: e.target.value })
        }
      >
        <option>Applied</option>
        <option>Interview</option>
        <option>Rejected</option>
      </select>

      <button type="submit" className="btn btn-info">Add Job</button>
    </form>
  );
}

export default JobForm;
