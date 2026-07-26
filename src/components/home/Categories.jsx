// ======================
// IMPORT
// ======================

import { Container, Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";

// Swiper Component & Modules
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Swiper CSS
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import useFetch from "../../hooks/useFetch";
import branchApi from "../../services/branchApi";

// ======================
// COMPONENT
// ======================

function FeaturedBranches() {
  const { data: branches, loading, error } = useFetch(branchApi.getAll);

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <p className="text-muted">Đang tải danh sách cơ sở...</p>
      </Container>
    );
  }

  if (error || !branches || branches.length === 0) return null;

  return (
    <section className="py-5 bg-light">
      <Container>
        {/* Tiêu đề */}
        <div className="text-center mb-4">
          <h3 className="fw-bold">🏥 Hệ thống cơ sở PetCare</h3>
          <p className="text-muted">
            Không gian hiện đại, trang thiết bị tiên tiến sẵn sàng phục vụ thú cưng
          </p>
        </div>

        {/* Slider Cơ sở */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{
            576: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
          }}
          className="pb-5 px-2"
        >
          {branches.map((item) => (
            <SwiperSlide key={item.id}>
              <Card className="h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                {/* Ảnh chi nhánh */}
                <div style={{ height: "200px", overflow: "hidden" }}>
                  <Card.Img
                    variant="top"
                    src={
                      item.image ||
                      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600"
                    }
                    className="w-100 h-100"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <Card.Body className="p-3 d-flex flex-column justify-content-between">
                  <div>
                    {/* Tên & Điểm đánh giá */}
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <Card.Title className="fw-bold fs-5 text-dark mb-0 text-truncate">
                        {item.name}
                      </Card.Title>
                      {item.rating && (
                        <Badge bg="warning" className="text-dark">
                          ⭐ {item.rating}
                        </Badge>
                      )}
                    </div>

                    {/* Địa chỉ */}
                    <Card.Text className="text-muted small mb-2 text-truncate-2">
                      📍 {item.address}
                    </Card.Text>

                    {/* Số điện thoại */}
                    <Card.Text className="text-muted small mb-2">
                      📞 {item.phone || "1900 1234"}
                    </Card.Text>

                    {/* Giờ mở cửa */}
                    <Card.Text className="text-muted small mb-3">
                      ⏰ {item.openHours || "08:00 - 20:00 hàng ngày"}
                    </Card.Text>
                  </div>

                  {/* Nút Xem chi tiết cơ sở */}
                  <Button
                    as={Link}
                    to={`/branches/${item.id}`}
                    variant="success"
                    className="w-100 rounded-pill fw-semibold"
                  >
                    Xem chi tiết cơ sở
                  </Button>
                </Card.Body>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}

export default FeaturedBranches;