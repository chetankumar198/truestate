const API_URL = process.env.REACT_APP_API_URL;

export async function fetchSales(params) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API_URL}?${query}`);
  return res.json();
}
