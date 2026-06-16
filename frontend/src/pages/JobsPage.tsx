import { useEffect, useState } from "react";
import { CustomerService } from "../services/customerService";
import { JobsService } from "../services/jobService";
import { Link } from "react-router-dom";
import { StatusEnumLabel } from "../constants/statusEnum";

export default function JobsPage() {
  const getToday = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const [customers, setCustomers] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);

  const [customerId, setCustomerId] = useState<number>(0);
  const [description, setDescription] = useState("");

  const [budgetDisplay, setBudgetDisplay] = useState("0.00");
  const [budget, setBudget] = useState(0);

  const [startDate, setStartDate] = useState(getToday());
  const [dueDate, setDueDate] = useState("");

  const pageSize = 5;
  const [page, setPage] = useState(0);

  const pagedJobs = jobs.slice(page * pageSize, (page + 1) * pageSize);

  const emptyRows = pageSize - pagedJobs.length;

  useEffect(() => {
    loadCustomers();
    loadJobs();
  }, []);

  const loadCustomers = async () => {
    const data = await CustomerService.getCustomers();
    setCustomers(data);
  };

  const loadJobs = async () => {
    const data = await JobsService.getJobs();
    setJobs(data);
  };

  const createJob = async () => {
    if (!customerId || !description) return;

    try {
      const job = {
        CustomerId: Number(customerId),
        StartDate: new Date(startDate).toISOString(),
        DueDate: new Date(dueDate).toISOString(),
        Budget: Number(budget),
        Description: description,
      };

      await JobsService.createJob(job);

      alert("Job created!");

      setCustomerId(0);
      setDescription("");
      setBudget(0);
      setBudgetDisplay("0.00");
      setStartDate(getToday());
      setDueDate("");

      await loadJobs();
    } catch (error) {
      console.log(error);
      alert("Failed job creation!");
    }
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Create Job</h2>

      {/* CENTERED FORM (same as JobOffer page) */}
      <div style={styles.centerWrapper}>
        <div style={styles.form}>
          <label>Customer</label>
          <select
            style={styles.input}
            value={customerId}
            onChange={(e) => setCustomerId(Number(e.target.value))}
          >
            <option value={0}>Select Customer</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.firstName} {c.lastName}
              </option>
            ))}
          </select>

          <br />
          <br />

          <label>Description</label>
          <input
            style={styles.input}
            placeholder="Job Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <br />
          <br />

          <label>Budget</label>
          <input
            style={styles.input}
            type="text"
            value={budgetDisplay}
            onFocus={() => {
              setBudgetDisplay("");
              setBudget(0);
            }}
            onChange={(e) => {
              const value = e.target.value;

              if (value === "") {
                setBudgetDisplay("");
                setBudget(0);
                return;
              }

              if (!isNaN(Number(value))) {
                setBudgetDisplay(value);
                setBudget(Number(value));
              }
            }}
            onBlur={() => {
              if (budgetDisplay !== "") {
                const formatted = Number(budgetDisplay).toFixed(2);
                setBudgetDisplay(formatted);
                setBudget(Number(formatted));
              } else {
                setBudgetDisplay("0.00");
              }
            }}
          />

          <br />
          <br />

          <label>Start Date</label>
          <input
            style={styles.input}
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          <br />
          <br />

          <label>Due Date</label>
          <input
            style={styles.input}
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <br />
          <br />

          <button style={styles.button} onClick={createJob}>
            Create Job
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div style={styles.tableWrapper}>
        <h2 style={styles.title}>Existing Jobs</h2>

        {jobs.length === 0 ? (
          <p>No jobs yet</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Description</th>
                <th style={styles.th}>Budget</th>
                <th style={styles.th}>Start Date</th>
                <th style={styles.th}>Due Date</th>
                <th style={styles.th}>Created By</th>
                <th style={styles.th}>Accepted By</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {pagedJobs.map((job) => (
                <tr key={job.id}>
                  <td style={styles.td}>{job.description}</td>
                  <td style={styles.td}>₱{Number(job.budget).toFixed(2)}</td>
                  <td style={styles.td}>
                    {new Date(job.startDate).toLocaleDateString()}
                  </td>
                  <td style={styles.td}>
                    {new Date(job.dueDate).toLocaleDateString()}
                  </td>
                  <td style={styles.td}>
                    {`${job.customer.lastName}, ${job.customer.firstName}`}
                  </td>
                  <td style={styles.td}>{job.acceptedBy}</td>
                  <td style={styles.td}>
                    {StatusEnumLabel[job.status] || "Unknown"}
                  </td>
                  <td style={styles.td}>
                    <Link to={`/jobs/${job.id}`}>View</Link>
                  </td>
                </tr>
              ))}

              {Array.from({
                length: emptyRows,
              }).map((_, i) => (
                <tr key={i}>
                  <td style={styles.td} />
                  <td style={styles.td} />
                  <td style={styles.td} />
                  <td style={styles.td} />
                  <td style={styles.td} />
                  <td style={styles.td} />
                  <td style={styles.td} />
                  <td style={styles.td} />
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles: any = {
  page: {
    padding: "30px",
    backgroundColor: "#f6f7fb",
    minHeight: "100vh",
    fontFamily: "Arial",
  },

  title: {
    textAlign: "center",
    fontSize: "22px",
    fontWeight: "700",
    color: "#111827",
    marginBottom: "15px",
  },

  centerWrapper: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "25px",
  },

  form: {
    width: "450px",
    padding: "20px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
  },

  input: {
    width: "100%",
    padding: "12px 14px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginTop: "6px",
    boxSizing: "border-box",
  },

  button: {
    width: "100%",
    padding: "12px",
    fontSize: "15px",
    fontWeight: "600",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "white",
    cursor: "pointer",
  },

  tableWrapper: {
    marginTop: "20px",
  },

  table: {
    width: "100%",
    maxWidth: "1200px",
    margin: "20px auto",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    tableLayout: "auto",
    border: "2px solid #333",
  },

  th: {
    border: "1px solid #333",
    padding: "10px",
    backgroundColor: "#f2f2f2",
    textAlign: "center",
    fontWeight: "bold",
  },

  td: {
    border: "1px solid #333",
    padding: "10px",
    textAlign: "left",
    height: "30px",
  },
};
