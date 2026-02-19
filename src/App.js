import Header from "./components/Header";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import Dashboard from "./components/Dashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <Header />
      <Dashboard />
      <JobForm />
      <JobList />
      <ToastContainer />
    </>
  );
}

export default App;


