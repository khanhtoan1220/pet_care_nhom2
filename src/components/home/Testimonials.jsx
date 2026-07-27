import React from "react";
import { Container, Row, Col, Card, Carousel } from "react-bootstrap";
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import useFetch from "../../hooks/useFetch";
import reviewApi from "../../services/reviewApi";

// Hàm chia 30 đánh giá thành các nhóm 3 cho Carousel Desktop
const chunkArray = (array, chunkSize) => {
  const chunks = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    chunks.push(array.slice(i, i + chunkSize));
  }
  return chunks;
};

function Testimonials() {
  const { data: testimonials, loading, error } = useFetch(reviewApi.getTestimonials);

  if (loading || error || !testimonials || testimonials.length === 0) return null;

  const avgRating = (
    testimonials.reduce((acc, cur) => acc + (cur.rating || 5), 0) / testimonials.length
  ).toFixed(1);

  const testimonialGroups = chunkArray(testimonials, 3);

  return (
    <section className="py-5 bg-light">
      <Container>
        {/* HEADER & BADGE TỔNG QUAN */}
        <div className="text-center mb-5">
          <h3 className="fw-bold mb-2">Khách hàng nói gì về PetCare? ❤️</h3>
          <p className="text-muted mb-3">
            Sự hài lòng của bạn và sức khỏe của thú cưng là niềm hạnh phúc lớn nhất của chúng tôi
          </p>

          <div className="d-inline-flex align-items-center gap-2 bg-white px-4 py-2 rounded-pill shadow-sm border">
            <span className="fw-bold text-warning fs-5">{avgRating}/5</span>
            <div className="d-flex text-warning">
              <FaStar />
            </div>
            <span className="text-muted opacity-50">|</span>
            <span className="text-secondary small">
              Dựa trên <strong>{testimonials.length}+ đánh giá</strong> thực tế
            </span>
          </div>
        </div>

        {/* CAROUSEL TRƯỢT 3 THẺ / HÀNG */}
        <Carousel
          controls={true}
          indicators={true}
          interval={5000}
          pause="hover"
          className="home-review-carousel px-md-5 pb-5"
          /* Custom 2 nút trượt màu trắng nổi bật, dễ bấm */
          prevIcon={
            <span 
              className="bg-white text-dark rounded-circle shadow border d-flex align-items-center justify-content-center"
              style={{ width: "42px", height: "42px" }}
            >
              <FaChevronLeft />
            </span>
          }
          nextIcon={
            <span 
              className="bg-white text-dark rounded-circle shadow border d-flex align-items-center justify-content-center"
              style={{ width: "42px", height: "42px" }}
            >
              <FaChevronRight />
            </span>
          }
        >
          {testimonialGroups.map((group, index) => (
            <Carousel.Item key={index}>
              <Row className="g-4">
                {group.map((item) => (
                  <Col key={item.id} md={4}>
                    <Card className="h-100 border-0 shadow-sm p-3 rounded-4">
                      <Card.Body className="d-flex flex-column justify-content-between">
                        <div>
                          {/* Icon ngoặc kép trang trí */}
                          <FaQuoteLeft className="text-success opacity-25 fs-1 mb-3" />

                          {/* Số sao đánh giá */}
                          <div className="d-flex gap-1 text-warning mb-3">
                            {[...Array(item.rating || 5)].map((_, i) => (
                              <FaStar key={i} />
                            ))}
                          </div>

                          {/* Nội dung đánh giá */}
                          <Card.Text className="text-secondary fst-italic mb-4">
                            "{item.content || item.comment}"
                          </Card.Text>
                        </div>

                        {/* Thông tin người dùng & Thú cưng */}
                        <div className="d-flex align-items-center gap-3 pt-3 border-top">
                          <img
                            src={
                              item.avatar ||
                              "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Default_pfp.jpg/500px-Default_pfp.jpg"
                            }
                            alt={item.customerName || item.userName}
                            className="rounded-circle"
                            style={{ width: "45px", height: "45px", objectFit: "cover" }}
                          />
                          <div>
                            <h6 className="fw-bold mb-0 text-dark">
                              {item.customerName || item.userName}
                            </h6>
                            <small className="text-muted d-block" style={{ fontSize: "12px" }}>
                              {item.petName ? `Sen của ${item.petName}` : "Khách hàng thân thiết"}
                              {item.serviceUsed && ` (${item.serviceUsed})`}
                            </small>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  );
}

export default Testimonials;