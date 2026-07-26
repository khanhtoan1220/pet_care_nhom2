import axiosClient from "./axiosClient";

const articleApi = {
  getAll() {
    return axiosClient.get("/articles");
  },

  getById(id) {
    return axiosClient.get(`/articles/${id}`);
  },
};

export default articleApi;