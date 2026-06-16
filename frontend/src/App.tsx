import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import CustomersPage from "./pages/CustomersPage";
import ContractorsPage from "./pages/ContractorsPage";
import JobsPage from "./pages/JobsPage";
import JobDetailsPage from "./pages/JobDetailsPage";
import JobOfferPage from "./pages/JobOfferPage";
import AcceptJobOffersPage from "./pages/AcceptOfferPage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/contractors" element={<ContractorsPage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/jobs/:id" element={<JobDetailsPage />} />
        <Route path="/joboffers" element={<JobOfferPage />} />
        <Route path="/acceptOffer" element={<AcceptJobOffersPage />} />
      </Routes>
    </BrowserRouter>
  );
}
