import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api/records";

export const getRecords = (filters = {}) => axios.get(API_BASE, { params: filters });
export const getFilterOptions = () => axios.get(`${API_BASE}/filters`);
export const getStats = (filters = {}) => axios.get(`${API_BASE}/stats`, { params: filters });
