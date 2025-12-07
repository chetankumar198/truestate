export default function FilterPanel({ params, update }) {
  return (
    <div className="filter-panel">
      <button className="reset-btn" onClick={() => {
  update("search", "");
  update("region", "");
  update("gender", "");
  update("category", "");
  update("tags", "");
  update("paymentMethod", "");
  update("minAge", "");
  update("maxAge", "");
  update("startDate", "");
  update("endDate", "");
}}>
  Reset Filters
</button>


      <select onChange={(e) => update("region", e.target.value)}>
        <option value="">Region</option>
        <option>North</option><option>South</option>
        <option>East</option><option>West</option>
      </select>

      <select onChange={(e) => update("gender", e.target.value)}>
        <option value="">Gender</option>
        <option>Male</option><option>Female</option>
      </select>

      <select onChange={(e) => update("category", e.target.value)}>
        <option value="">Category</option>
        <option>Clothing</option>
        <option>Electronics</option>
        <option>Food</option>
      </select>

      <select onChange={(e) => update("paymentMethod", e.target.value)}>
        <option value="">Payment</option>
        <option>Cash</option><option>Card</option><option>UPI</option>
      </select>

      <input type="number" placeholder="Min Age"
        onChange={(e) => update("minAge", e.target.value)}
      />

      <input type="number" placeholder="Max Age"
        onChange={(e) => update("maxAge", e.target.value)}
      />

      <input type="date"
        onChange={(e) => update("startDate", e.target.value)}
      />

      <input type="date"
        onChange={(e) => update("endDate", e.target.value)}
      />

      <select onChange={(e) => update("limit", e.target.value)}>
  <option value="10">10 per page</option>
  <option value="20">20 per page</option>
  <option value="50">50 per page</option>
  <option value="100">100 per page</option>
  <option value="200">200 per page</option>
</select>



    </div>
  );
}
