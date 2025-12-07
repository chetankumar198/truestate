// src/components/Sidebar.jsx
import DashboardIcon from "@mui/icons-material/Dashboard";
import AssessmentIcon from "@mui/icons-material/Assessment";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import StoreIcon from "@mui/icons-material/Store";

export default function Sidebar() {
  return (
    <aside className="sidebar-glass">
      <div className="sidebar-logo-row">
        <StoreIcon className="sidebar-logo-icon" />
        <span className="sidebar-logo-text">Vault</span>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-item active">
          <DashboardIcon />
          <span>Dashboard</span>
        </div>
        <div className="sidebar-item">
          <AssessmentIcon />
          <span>Reports</span>
        </div>
        <div className="sidebar-item">
          <ReceiptLongIcon />
          <span>Invoices</span>
        </div>
      </nav>
    </aside>
  );
}
