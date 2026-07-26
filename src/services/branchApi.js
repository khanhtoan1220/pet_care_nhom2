import axiosClient from "./axiosClient";

const branchApi = {
  getAll() {
    return axiosClient.get("/branches");
  },

  getById(id) {
    return axiosClient.get(`/branches/${id}`);
  },
};

export default branchApi;