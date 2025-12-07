// src/components/SalesPage.jsx
import Sidebar from "./Sidebar";
import HeaderBar from "./HeaderBar";
import FilterPanel from "./FilterPanel";
import TransactionsTable from "./TransactionsTable";
import PaginationControls from "./PaginationControls";
import useSalesData from "../hooks/useSalesData";

export default function SalesPage() {
  const {
    data,
    params,
    update,
    totalPages,
    loading,
    nextPage,
    prevPage,
    goToPage,
  } = useSalesData();

  return (
    <div className="app-shell">
      <Sidebar />

      <div className="main-shell">
        <HeaderBar params={params} update={update} />

        <div className="filters-shell">
          <FilterPanel params={params} update={update} />
        </div>

        <div className="cards-row">
          <div className="card stat-card">
            <span className="card-label">Total Units Sold</span>
            <span className="card-value">{data.length}</span>
          </div>
          <div className="card stat-card">
            <span className="card-label">Total Amount</span>
            <span className="card-value">
              ₹{data.reduce((s, a) => s + (a.finalAmount || 0), 0).toLocaleString()}
            </span>
          </div>
          <div className="card stat-card">
            <span className="card-label">Total Discount %</span>
            <span className="card-value">
              {data.length
                ? (data.reduce((s, a) => s + (a.discountPercentage || 0), 0) /
                   data.length).toFixed(1) + "%"
                : "0%"}
            </span>
          </div>
        </div>

        <div className="glass-panel">
          <TransactionsTable rows={data} loading={loading} />
        </div>

        <PaginationControls
          page={params.page}
          totalPages={totalPages}
          nextPage={nextPage}
          prevPage={prevPage}
          goTo={goToPage}
        />
      </div>
    </div>
  );
}
