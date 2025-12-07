export default function TransactionsTable({ rows, loading }) {

  // 🔹 Show skeleton loader when loading
  if (loading) {
    return (
      <div className="table-box">
        <div className="skeleton-row"></div>
        <div className="skeleton-row"></div>
        <div className="skeleton-row"></div>
      </div>
    );
  }

  // 🔹 If no data found
  if (!loading && rows.length === 0) {
    return (
      <div className="table-box empty-box">
        <p className="empty-text">No matching results found.</p>
      </div>
    );
  }

  // 🔹 Normal table
  return (
    <div className="table-box">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Gender</th>
            <th>Age</th>
            <th>Category</th>
            <th>Qty</th>
            <th>Final Amount</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.transactionId}</td>
              <td>{new Date(r.date).toLocaleDateString()}</td>
              <td>{r.customerName}</td>
              <td>{r.phoneNumber}</td>
              <td>{r.gender}</td>
              <td>{r.age}</td>
              <td>{r.productCategory}</td>
              <td>{r.quantity}</td>
              <td>₹{r.finalAmount}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
