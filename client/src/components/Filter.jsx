export default function Filter({ filters, setFilters }) {
    return (
      <div style={{ minWidth: "200px", backgroundColor: "#f0fdf4", padding: "1rem", borderRadius: "0.5rem" }}>
        <h3>Filters</h3>
  
        <label>Type</label>
        <select onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
          <option value="">All</option>
          <option value="Full-Time">Full-Time</option>
          <option value="Internship">Internship</option>
        </select>
  
        <label>Location</label>
        <input type="text" placeholder="City/State" onChange={(e) => setFilters({ ...filters, location: e.target.value })} />
  
        <label>Company</label>
        <input type="text" placeholder="Company Name" onChange={(e) => setFilters({ ...filters, company: e.target.value })} />
      </div>
    );
  }
  