import axiosClient from "./axiosClient";

const promotionApi = {
  getAll: () => axiosClient.get("/promotions"),
};

export default promotionApi;