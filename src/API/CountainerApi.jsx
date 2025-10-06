import axios from "axios";

export const BASE_URL = "https://hastin-container.com/staging/app";


  const token = localStorage.getItem("authToken");
export const containerApi = axios.create({
   base_URL:"https://hastin-container.com/staging/",
  headers: {
   Authorization: `BslogiKey ${token}`,
    "Content-Type": "application/json",
    "Aid":"86f15c81-66d3-4237-bb29-6c4e7a9daacf",
    
  },
});

containerApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers["Authorization"] = `BslogiKey ${token}`; // or BslogiKey if needed
  }
  return config;
});
export default containerApi;
