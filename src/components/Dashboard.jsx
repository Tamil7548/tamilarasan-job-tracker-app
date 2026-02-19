import { useJobs } from "../context/JobContext";
import { motion } from "framer-motion";

function Dashboard() {
  const { jobs } = useJobs();

  const total = jobs.length;
  const applied = jobs.filter((job) => job.status === "Applied").length;
  const interview = jobs.filter((job) => job.status === "Interview").length;
  const rejected = jobs.filter((job) => job.status === "Rejected").length;

  const stats = [
    { title: "Total", value: total },
    { title: "Applied", value: applied },
    { title: "Interview", value: interview },
    { title: "Rejected", value: rejected },
  ];

  return (
    <div className="dashboard">
      {stats.map((item, index) => (
        <motion.div
          key={index}
          className="card"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.2 }}
        >
          <h3>{item.title}</h3>
          <p>{item.value}</p>
        </motion.div>
      ))}
    </div>
  );
}

export default Dashboard;
