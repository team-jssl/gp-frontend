import axios from "axios";

function createAxiosInstance(auth) {
  const instance = axios.create({
    baseURL: "https://api-dev.gp.jssl.kr/"
  });

  instance.interceptors.request.use(
    (config) => {
      const accessToken = auth.user?.access_token; 
      try {
        if (accessToken) {
          config.headers["Authorization"] = `Bearer ${accessToken}`;
        }
        return config;
      } catch (err) {
        console.error("[_axios.interceptors.request] config : " + err.message);
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  return instance;
};

export default createAxiosInstance;
