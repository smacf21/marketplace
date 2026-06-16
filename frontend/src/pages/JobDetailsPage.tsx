import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { JobsService } from "../services/jobService";
import { StatusEnum } from "../constants/statusEnum";
import { useNavigate } from "react-router-dom";

export default function JobDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [job, setJob] = useState<any>(null);

  useEffect(() => {
    const loadJob = async () => {
      if (!id) return;
      const data = await JobsService.getJobById(Number(id));
      setJob(data);
    };

    loadJob();
  }, [id]);

  if (!job) return <p>Loading...</p>;

  return (
    <div style={styles.card}>
      <h2>Job Details</h2>

      <p>
        <b>Description:</b> {job.description}
      </p>

      <p>
        <b>Budget:</b> ₱{Number(job.budget).toFixed(2)}
      </p>

      <p>
        <b>Start Date:</b> {new Date(job.startDate).toLocaleDateString()}
      </p>

      <p>
        <b>Due Date:</b> {new Date(job.dueDate).toLocaleDateString()}
      </p>

      <p>
        <b>Status:</b> {StatusEnum[job.status] || "Unknown"}
      </p>

      <p>
        <b>Accepted By:</b> {job.acceptedBy || "Not yet accepted"}
      </p>

      <hr />

      <p>
        <b>Customer:</b>{" "}
        {job.customer
          ? `${job.customer.lastName}, ${job.customer.firstName}`
          : "—"}
      </p>
      <button onClick={() => navigate("/jobs")} style={styles.backBtn}>
        ← Back to Jobs
      </button>
    </div>
  );
}

const styles = {
  page: {
    padding: "30px",
    backgroundColor: "#f6f7fb",
    minHeight: "100vh",
    fontFamily: "Arial",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    marginTop: "15px",
  },
  backBtn: {
    bottom: "20px",
    left: "20px",
    padding: "10px 16px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    zIndex: 1000,
  },
};
