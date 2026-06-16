import { NavLink } from "react-router-dom";

export default function Navbar() {
  const getLinkStyle = ({ isActive }: { isActive: boolean }) => ({
    ...styles.link,
    ...(isActive ? styles.activeLink : {}),
  });

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>MarketPlace</div>

      <div style={styles.menu}>
        <NavLink to="/" style={getLinkStyle}>
          Dashboard
        </NavLink>

        <NavLink to="/customers" style={getLinkStyle}>
          Customers
        </NavLink>

        <NavLink to="/contractors" style={getLinkStyle}>
          Contractors
        </NavLink>

        <NavLink to="/jobs" style={getLinkStyle}>
          Jobs
        </NavLink>

        <NavLink to="/joboffers" style={getLinkStyle}>
          Job Offers
        </NavLink>

        <NavLink to="/acceptOffer" style={getLinkStyle}>
          Accept Offers
        </NavLink>
      </div>
    </nav>
  );
}

const styles: any = {
  nav: {
    height: "70px",
    background: "#ffffff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 30px",
    borderBottom: "1px solid #e5e7eb",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },

  logo: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#2563eb",
  },

  menu: {
    display: "flex",
    gap: "12px",
  },

  link: {
    textDecoration: "none",
    color: "#4b5563",
    padding: "10px 16px",
    borderRadius: "10px",
    fontWeight: "500",
    transition: "0.2s ease",
  },

  activeLink: {
    backgroundColor: "#2563eb",
    color: "#fff",
    boxShadow: "0 4px 12px rgba(37,99,235,0.3)",
  },
};
