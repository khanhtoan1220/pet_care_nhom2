import axiosClient from "./axiosClient";

const petTypeApi = {
  getAll() {
    return axiosClient.get("/petTypes");
  },
};

export default petTypeApi;