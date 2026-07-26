import axiosClient from "./axiosClient";

const bookingApi = {
  getAll() {
    return axiosClient.get("/bookings");
  },

  getById(id) {
    return axiosClient.get(`/bookings/${id}`);
  },

  create(data) {
    return axiosClient.post("/bookings", data);
  },

  update(id, data) {
    return axiosClient.patch(`/bookings/${id}`, data);
  },

  findByCodeAndPhone(code, phone) {
    return axiosClient.get(
      `/bookings?bookingCode=${code}&customerPhone=${phone}`
    );
  },
};

export default bookingApi;