import { useEffect, useState } from "react";
import { ContractorService } from "../services/contractorService";

export default function ContractorsPage() {
  const [contractors, setContractors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const pageSize = 8; // 👈 same as Customers
  const [page, setPage] = useState(0);

  const pagedContractors = contractors.slice(
    page * pageSize,
    (page + 1) * pageSize
  );

  const loadContractors = async () => {
    try {
      setLoading(true);
      const data = await ContractorService.getContractors();
      setContractors(data);
    } catch {
      setError("Failed to load contractors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContractors();
  }, []);

  const totalPages = Math.ceil(contractors.length / pageSize);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Contractors</h1>
        <p style={styles.subtitle}>Registered contractors and their ratings</p>
      </div>

      {loading && <div style={styles.infoBox}>Loading contractors...</div>}

      {error && <div style={styles.errorBox}>{error}</div>}

      {!loading && contractors.length === 0 && (
        <div style={styles.infoBox}>No contractors found</div>
      )}

      {/* GRID */}
      {!loading && contractors.length > 0 && (
        <div style={styles.grid}>
          {pagedContractors.map((c) => (
            <div key={c.id} style={styles.card}>
              <div style={styles.avatar}>{c.businessName?.charAt(0)}</div>

              <div>
                <div style={styles.name}>{c.businessName}</div>

                <div style={styles.meta}>Rating: ⭐ {c.rating}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PAGINATION */}
      {contractors.length > pageSize && (
        <div style={styles.pagination}>
          <button disabled={page === 0} onClick={() => setPage(page - 1)}>
            Previous
          </button>

          <span style={{ margin: "0 10px" }}>
            Page {page + 1} / {totalPages}
          </span>

          <button
            disabled={page + 1 >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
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

  header: {
    marginBottom: "20px",
  },

  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    marginTop: "6px",
    color: "#6b7280",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)", // 👈 consistent with Customers
    gap: "16px",
  },

  card: {
    background: "#fff",
    padding: "16px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    minHeight: "90px",
  },

  avatar: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "#10b981",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },

  name: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#111827",
  },

  meta: {
    fontSize: "12px",
    color: "#6b7280",
  },

  pagination: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
  },

  infoBox: {
    padding: "12px",
    background: "#e0f2fe",
    borderRadius: "8px",
    marginBottom: "16px",
  },

  errorBox: {
    padding: "12px",
    background: "#fee2e2",
    borderRadius: "8px",
    marginBottom: "16px",
    color: "#991b1b",
  },
};
