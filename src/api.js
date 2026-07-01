import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000"
});

api.interceptors.request.use((req) => {
  const token = localStorage.getItem("accessToken");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err.response.status === 401) {
      const refreshToken = localStorage.getItem("refreshToken");
      const response = await axios.post(
        "http://localhost:5000/refresh-token",
        { refreshToken }
      );

      localStorage.setItem("accessToken", response.data.accessToken);
      err.config.headers.Authorization =
        "Bearer " + response.data.accessToken;

      return axios(err.config);
    }
    return Promise.reject(err);
  }
);

export default api;