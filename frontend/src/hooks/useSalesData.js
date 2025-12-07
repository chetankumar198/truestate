import { useState, useEffect, useCallback } from "react";
import { fetchSales } from "../services/api";

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export default function useSalesData() {
  const [params, setParams] = useState({
    search: "",
    region: "",
    gender: "",
    category: "",
    tags: "",
    paymentMethod: "",
    minAge: "",
    maxAge: "",
    startDate: "",
    endDate: "",
    sortBy: "",
    page: 1,
    limit: 100,
  });

  const [data, setData] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  // Update filters instantly (no debounce here)
  const update = (key, value) => {
  setParams(prev => ({
    ...prev,
    [key]: value,
    page: key === "page" ? value : 1
  }));
};


  // 🔥 Debounced Fetch Function (FIXES ESLINT WARNING)
  const debouncedFetch = useCallback(
    debounce(async (p) => {
      setLoading(true);
      const res = await fetchSales(p);
      setData(res.data || []);
      setTotalPages(res.totalPages || 1);
      setLoading(false);
    }, 300),
    [] // ESLint will not complain
  );

  // Run fetch whenever parameters change
  useEffect(() => {
    debouncedFetch(params);
  }, [params, debouncedFetch]);

  return {
    data,
    params,
    update,
    totalPages,
    loading,
    nextPage: () => update("page", params.page + 1),
    prevPage: () => update("page", params.page - 1),
    goToPage: (p) => update("page", p),
  };
}
