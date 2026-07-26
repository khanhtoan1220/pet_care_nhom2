import axiosClient from "./axiosClient";

const serviceApi = {

  // Lấy tất cả dịch vụ
  getAll() {
    return axiosClient.get("/services");
  },

  // Lấy danh mục dịch vụ (Spa, Cắt tỉa, Tiêm phòng,...)
  getCategories() {
    return axiosClient.get("/serviceCategories");
  },

  // Lấy chi tiết dịch vụ theo ID
  getById(id) {
    return axiosClient.get(`/services/${id}`);
  },

};

export default serviceApi;