import { useEffect, useState } from "react";
import { JobOfferService } from "../services/jobOfferService";
import { JobsService } from "../services/jobService";
import { ContractorService } from "../services/contractorService";
import { JobOfferStatusEnumLabel } from "../constants/statusEnum";

export default function JobOffersPage() {
  const [jobOffers, setJobOffers] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [contractors, setContractors] = useState<any[]>([]);

  const [jobId, setJobId] = useState<number>(0);
  const [contractorId, setContractorId] = useState<number>(0);
  const [offerPrice, setOfferPrice] = useState("");

  const pageSize = 5;
  const [page, setPage] = useState(0);

  const pagedOffers = jobOffers.slice(page * pageSize, (page + 1) * pageSize);

  const emptyRows = pageSize - pagedOffers.length;

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const [offers, jobsData, contractorsData] = await Promise.all([
        JobOfferService.getJobOffers(),
        JobsService.getJobs(),
        ContractorService.getContractors(),
      ]);
      setJobOffers(offers);
      setJobs(jobsData);
      setContractors(contractorsData);
    } catch (error) {
      console.log(error);
      alert("Failed loading data");
    }
  };

  const createOffer = async () => {
    if (!jobId || !contractorId || !offerPrice) {
      alert("Complete all fields");
      return;
    }

    try {
      var jobOfferDto = {
        JobId: Number(jobId),
        ContractorId: Number(contractorId),
        OfferPrice: Number(offerPrice),
      };
      var result = await JobOfferService.createJobOffer(jobOfferDto);
      alert(result.message);
      setJobId(0);
      setContractorId(0);
      setOfferPrice("");
      await loadAll();
    } catch (error) {
      console.log(error);
      alert("Failed creating job offer");
    }
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Create Job Offer</h2>

      {/* CENTER FORM */}
      <div style={styles.centerWrapper}>
        <div style={styles.form}>
          <label>Job</label>
          <select
            style={styles.input}
            value={jobId}
            onChange={(e) => setJobId(Number(e.target.value))}
          >
            <option value={0}>Select Job</option>
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>
                {j.description} - {Number(j.budget).toFixed(2)}
              </option>
            ))}
          </select>

          <br />
          <br />

          <label>Contractor</label>
          <select
            style={styles.input}
            value={contractorId}
            onChange={(e) => setContractorId(Number(e.target.value))}
          >
            <option value={0}>Select Contractor</option>
            {contractors.map((c) => (
              <option key={c.id} value={c.id}>
                {c.businessName}
              </option>
            ))}
          </select>

          <br />
          <br />

          <label>Offer Price</label>
          <input
            style={styles.input}
            type="number"
            placeholder="Enter offer price"
            value={offerPrice}
            onChange={(e) => setOfferPrice(e.target.value)}
          />

          <br />
          <br />

          <button style={styles.button} onClick={createOffer}>
            Create Job Offer
          </button>
        </div>
      </div>

      <h2 style={styles.title}>Existing Job Offers</h2>

      {/* TABLE */}
      {jobOffers.length === 0 ? (
        <p>No job offers yet</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Job</th>
              <th style={styles.th}>Contractor</th>
              <th style={styles.th}>Budget Price</th>
              <th style={styles.th}>Offer Price</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>

          <tbody>
            {pagedOffers.map((o) => (
              <tr key={o.id}>
                <td style={styles.td}>{o.job?.description}</td>
                <td style={styles.td}>{o.contractor?.businessName}</td>
                <td style={styles.td}>₱{Number(o.job.budget).toFixed(2)}</td>
                <td style={styles.td}>₱{Number(o.offerPrice).toFixed(2)}</td>
                <td style={styles.td}>
                  {JobOfferStatusEnumLabel[o.status] || "Unknown"}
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
              </tr>
            ))}
          </tbody>
        </table>
      )}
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
    padding: "12px",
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
