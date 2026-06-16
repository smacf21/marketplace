import { useEffect, useState } from "react";
import { CustomerService } from "../services/customerService.ts";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
  });

  const pageSize = 8;
  const [page, setPage] = useState(0);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const data = await CustomerService.getCustomers();
      setCustomers(data);
    } catch {
      setError("Failed to load customers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const totalPages = Math.ceil(customers.length / pageSize);

  const pagedCustomers = customers.slice(
    page * pageSize,
    (page + 1) * pageSize
  );

  const clearForm = () => {
    setForm({
      firstName: "",
      lastName: "",
    });
    setEditingId(null);
  };

  const handleSave = async () => {
    try {
      if (!form.firstName || !form.lastName) {
        alert("Please complete fields");
        return;
      }

      let response;
      if (editingId) {
        response = await CustomerService.updateCustomer(editingId, form);
      } else {
        response = await CustomerService.createCustomer(form);
      }

      alert(response.message);
      clearForm();
      await loadCustomers();
    } catch {
      alert("Failed to save customer");
    }
  };

  const handleEdit = (customer: any) => {
    setEditingId(customer.id);
    setForm({
      firstName: customer.firstName,
      lastName: customer.lastName,
    });
  };

  const handleDelete = async (id: number) => {
    const confirmed = confirm("Delete this customer?");

    if (!confirmed) return;

    try {
      await CustomerService.deleteCustomer(id);
      await loadCustomers();
      alert("Deleted successfully");
    } catch {
      alert("Failed to delete customer");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Customers</h1>
        <p style={styles.subtitle}>Manage and view registered customers</p>
      </div>

      {/* FORM */}
      <div style={styles.formCard}>
        <h3>{editingId ? "Edit Customer" : "Create Customer"}</h3>

        <div style={styles.formRow}>
          <input
            placeholder="First Name"
            value={form.firstName}
            onChange={(e) =>
              setForm({
                ...form,
                firstName: e.target.value,
              })
            }
            style={styles.input}
          />

          <input
            placeholder="Last Name"
            value={form.lastName}
            onChange={(e) =>
              setForm({
                ...form,
                lastName: e.target.value,
              })
            }
            style={styles.input}
          />

          <button style={styles.saveBtn} onClick={handleSave}>
            {editingId ? "Update" : "Create"}
          </button>

          {editingId && (
            <button style={styles.cancelBtn} onClick={clearForm}>
              Cancel
            </button>
          )}
        </div>
      </div>

      {loading && <div style={styles.infoBox}>Loading customers...</div>}

      {error && <div style={styles.errorBox}>{error}</div>}

      {!loading && customers.length > 0 && (
        <div style={styles.grid}>
          {pagedCustomers.map((c) => (
            <div key={c.id} style={styles.card}>
              <div style={styles.avatar}>
                {c.firstName?.charAt(0)}
                {c.lastName?.charAt(0)}
              </div>

              <div style={{ flex: 1 }}>
                <div style={styles.name}>
                  {c.firstName} {c.lastName}
                </div>

                <div style={styles.meta}>Customer ID: {c.id}</div>
              </div>

              <div style={styles.actionGroup}>
                <button style={styles.editBtn} onClick={() => handleEdit(c)}>
                  Edit
                </button>

                <button
                  style={styles.deleteBtn}
                  onClick={() => handleDelete(c.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {customers.length > pageSize && (
        <div style={styles.pagination}>
          <button disabled={page === 0} onClick={() => setPage(page - 1)}>
            Previous
          </button>

          <span>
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
  },

  subtitle: {
    color: "#6b7280",
  },

  formCard: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },

  formRow: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    flex: 1,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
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
    background: "#4f46e5",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },

  name: {
    fontWeight: "600",
  },

  meta: {
    fontSize: "12px",
    color: "#6b7280",
  },

  actionGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  saveBtn: {
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 14px",
    cursor: "pointer",
  },

  editBtn: {
    background: "#f59e0b",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "6px 10px",
    cursor: "pointer",
  },

  deleteBtn: {
    background: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "6px 10px",
    cursor: "pointer",
  },

  cancelBtn: {
    background: "#6b7280",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 14px",
    cursor: "pointer",
  },

  pagination: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },

  infoBox: {
    padding: "12px",
    background: "#e0f2fe",
    borderRadius: "8px",
  },

  errorBox: {
    padding: "12px",
    background: "#fee2e2",
    borderRadius: "8px",
    color: "#991b1b",
  },
};
