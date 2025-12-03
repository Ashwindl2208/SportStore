import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3123/api/auth",
  withCredentials: true, // allow cookies (refreshToken)
});

// Auto-refresh access token
api.interceptors.response.use(
  res => res,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refresh = await axios.get(
          "http://localhost:3123/api/auth/refresh-token",
          { withCredentials: true }
        );

        const newAccessToken = refresh.data.accessToken;
        localStorage.setItem("token", newAccessToken);

        api.defaults.headers.common["Authorization"] = `Bearer ${newAccessToken}`;
        originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;

        return api(originalRequest);
      } catch (err) {
        console.log("Refresh failed:", err);
      }
    }

    return Promise.reject(error);
  }
);

export default api;