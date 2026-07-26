import axiosClient from "./axiosClient";

const reviewApi = {
  // Lấy tất cả đánh giá
  getAll() {
    return axiosClient.get("/reviews");
  },

  // Lấy đánh giá theo ID dịch vụ
  getByServiceId(serviceId) {
    return axiosClient.get(`/reviews?serviceId=${serviceId}`);
  },

  // Lấy danh sách cảm nhận khách hàng hiển thị trên Trang chủ
  getTestimonials() {
    return axiosClient.get("/testimonials");
  },

  // Tạo đánh giá mới
  create(data) {
    return axiosClient.post("/reviews", data);
  },
};

export default reviewApi;