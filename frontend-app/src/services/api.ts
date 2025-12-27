import axios from "axios";

export const api = axios.create({
  baseURL: "http://10.222.122.10:5000/api",
});
