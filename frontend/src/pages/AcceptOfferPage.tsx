import { useEffect, useState } from "react";
import { CustomerService } from "../services/customerService";
import { JobOfferService } from "../services/jobOfferService";
import {
  JobOfferStatusEnum,
  StatusEnum,
  JobOfferStatusEnumLabel,
  StatusEnumLabel,
} from "../constants/statusEnum";

export default function AcceptJobOffersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [customerId, setCustomerId] = useState<number>(0);

  const [jobOffers, setJobOffers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const pageSize = 5;
  const [page, setPage] = useState(0);
  const pagedOffers = jobOffers.slice(page * pageSize, (page + 1) * pageSize);
  const emptyRows = pageSize - pagedOffers.length;

  const [expandedJobs, setExpandedJobs] = useState<Record<number, boolean>>({});

  useEffect(() => {
    loadCustomers();
  }, []);

  useEffect(() => {
    if (customerId > 0) {
      loadOffers(customerId);
    } else {
      setJobOffers([]);
    }
  }, [customerId]);

  const loadCustomers = async () => {
    const data = await CustomerService.getCustomers();
    setCustomers(data);
  };

  const loadOffers = async (id: number) => {
    try {
      setLoading(true);

      const data = await JobOfferService.getJobOffersByCustomer(id);

      setJobOffers(data);
    } catch (error) {
      console.log(error);
      alert("Failed loading job offers");
    } finally {
      setLoading(false);
    }
  };

  const groupedOffers = () => {
    const groups: Record<number, any> = {};
    jobOffers.forEach((offer) => {
      const jobId = offer.job?.id;

      if (!groups[jobId]) {
        groups[jobId] = {
          jobId,
          jobDescription: offer.job?.description,
          status: offer.job?.status,
          offers: [],
        };
      }

      groups[jobId].offers.push(offer);
    });

    Object.values(groups).forEach((group: any) => {
      group.offers.sort((a: any, b: any) => a.offerPrice - b.offerPrice);
    });
    return Object.values(groups);
  };

  const toggleJob = (jobId: number) => {
    setExpandedJobs((prev) => ({
      ...prev,
      [jobId]: !prev[jobId],
    }));
  };

  const acceptOffer = async (offerId: number) => {
    try {
      await JobOfferService.acceptJobOffer(offerId);

      alert("Offer Accepted!");

      if (customerId > 0) {
        await loadOffers(customerId);
      }
    } catch (error) {
      console.log(error);
      alert("Failed to accept offer");
    }
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Accept Job Offers</h2>

      {/* CUSTOMER DROPDOWN */}
      <div style={styles.centerWrapper}>
        <div style={styles.form}>
          <label>Select Customer</label>

          <select
            style={styles.input}
            value={customerId}
            onChange={(e) => setCustomerId(Number(e.target.value))}
          >
            <option value={0}>Choose Customer</option>

            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.firstName} {c.lastName}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Job Description</th>
              <th style={styles.th}>Offers</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>

          <tbody>
            {groupedOffers().map((group: any) => {
              const isOpen = expandedJobs[group.jobId] ?? false;

              return (
                <>
                  {/* PARENT ROW */}
                  <tr key={group.jobId}>
                    <td
                      style={{
                        ...styles.td,
                        textAlign: "left",
                        paddingLeft: "20px",
                      }}
                    >
                      <strong>{group.jobDescription}</strong>
                    </td>
                    <td style={styles.td}>{group.offers.length} offer(s)</td>

                    <td style={styles.td}>
                      <span style={styles.statusBadge}>
                        {StatusEnumLabel[group.status] || "Unknown"}
                      </span>
                    </td>

                    <td style={styles.td}>
                      <button
                        style={styles.expandBtn}
                        onClick={() => toggleJob(group.jobId)}
                      >
                        {isOpen ? "Hide" : "View"}
                      </button>
                    </td>
                  </tr>

                  {/* CHILD TABLE */}
                  {isOpen && (
                    <tr>
                      <td
                        colSpan={4}
                        style={{
                          padding: 0,
                          margin: 0,
                        }}
                      >
                        <div style={{ width: "100%" }}>
                          <table style={styles.innerTable}>
                            <thead>
                              <tr>
                                <th style={styles.innerTh}>Contractor</th>
                                <th style={styles.innerTh}>Offer Price</th>
                                <th style={styles.innerTh}>Status</th>
                                {group.status !== StatusEnum.Completed && (
                                  <th style={styles.innerTh}>Action</th>
                                )}
                              </tr>
                            </thead>
                            <tbody>
                              {group.offers.map((o: any, index: number) => {
                                const isLowest = index === 0;

                                return (
                                  <tr
                                    key={o.id}
                                    style={{
                                      backgroundColor: isLowest
                                        ? "#ecfdf5"
                                        : "#fff",
                                    }}
                                  >
                                    <td
                                      style={{
                                        ...styles.innerTd,
                                        fontWeight: 600,
                                      }}
                                    >
                                      {o.contractor?.businessName}
                                    </td>
                                    <td style={styles.innerTd}>
                                      ₱{Number(o.offerPrice).toFixed(2)}
                                    </td>
                                    <td style={styles.innerTd}>
                                      {JobOfferStatusEnumLabel[o.status] ||
                                        "Unknown"}
                                    </td>

                                    {group.status !== StatusEnum.Completed && (
                                      <td style={styles.innerTd}>
                                        {o.status !==
                                          JobOfferStatusEnum.Accepted && (
                                          <button
                                            style={styles.acceptBtn}
                                            onClick={() => acceptOffer(o.id)}
                                          >
                                            Accept
                                          </button>
                                        )}
                                      </td>
                                    )}
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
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
    marginBottom: "20px",
  },
  form: {
    width: "350px",
    padding: "16px",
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
  tableWrapper: {
    marginTop: "20px",
  },
  table: {
    width: "90%",
    maxWidth: "1200px",
    margin: "20px auto",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    tableLayout: "fixed",
    border: "2px solid #333",
  },
  th: {
    border: "1px solid #333",
    padding: "12px",
    textAlign: "center",
    fontWeight: "bold",
    backgroundColor: "#e5e7eb",
  },
  td: {
    border: "1px solid #333",
    padding: "10px",
    textAlign: "center",
    height: "30px",
  },
  button: {
    padding: "6px 10px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#10b981",
    color: "white",
    cursor: "pointer",
    fontWeight: "600",
  },
  innerTable: {
    width: "100%",
    borderCollapse: "collapse",
    tableLayout: "fixed",
    margin: 0,
  },
  innerTd: {
    padding: "14px",
    border: "1px solid #e5e7eb",
    textAlign: "center",
    width: "25%",
  },
  innerTh: {
    padding: "14px",
    backgroundColor: "#e5e7eb",
    border: "1px solid #d1d5db",
    textAlign: "center",
    fontWeight: "bold",
    width: "25%",
  },
};
