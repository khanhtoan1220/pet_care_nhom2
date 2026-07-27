import { Container, Row, Col, Card, Badge, Button } from "react-bootstrap";
import { FaTag, FaRegClock } from "react-icons/fa";
import { Link } from "react-router-dom";

import useFetch from "../../hooks/useFetch";
import promotionApi from "../../services/promotionApi";

function Promotions() {
  const { data: promotions, loading, error } = useFetch(
    promotionApi.getAll
  );

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <h4>Đang tải ưu đãi...</h4>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5 text-center text-danger">
        <h4>{error}</h4>
      </Container>
    );
  }

  if (!promotions || promotions.length === 0) {
    return null;
  }

  // Chỉ lấy ưu đãi đang hoạt động
  const activePromotions = promotions
    .filter((promo) => promo.isActive)
    .slice(0, 3);

  return (
    <section className="py-5 bg-light">
      <Container>
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h2 className="fw-bold mb-2">
              Ưu đãi hấp dẫn 🔥
            </h2>

            <p className="text-muted mb-0">
              Săn ngay voucher giảm giá cho dịch vụ yêu thích
            </p>
          </div>
        </div>

        <Row className="g-4">

          {activePromotions.map((item) => (

            <Col
              key={item.id}
              lg={4}
              md={6}
            >

              <Card className="h-100 border-0 shadow-sm">

                <Card.Body className="d-flex flex-column">

                  {/* Badge + HSD */}
                  <div className="d-flex justify-content-between align-items-center mb-3">

                    <Badge
                      bg="danger"
                      pill
                      className="px-3 py-2"
                    >
                      {item.discountType === "percent"
                        ? `Giảm ${item.discountValue}%`
                        : `Giảm ${item.discountValue.toLocaleString()}đ`}
                    </Badge>

                    <small className="text-muted">
                      <FaRegClock className="me-1" />
                      HSD:{" "}
                      {new Date(item.endDate).toLocaleDateString("vi-VN")}
                    </small>

                  </div>

                  {/* Tiêu đề */}
                  <Card.Title className="fw-bold mb-3">
                    {item.title}
                  </Card.Title>

                  {/* Mô tả */}
                  <Card.Text className="text-muted flex-grow-1">
                    {item.description}
                  </Card.Text>

                  <hr />

                  {/* Mã giảm giá */}
                  <div className="d-flex justify-content-between align-items-center">

                    <div className="fw-semibold text-success">

                      <FaTag className="me-1" />

                      Mã:

                      <span className="ms-2 badge bg-light text-dark border">
                        {item.code}
                      </span>

                    </div>

                    <Button
                      as={Link}
                      to={`/booking?code=${item.code}`}
                      variant="success"
                    >
                      Dùng ngay
                    </Button>

                  </div>

                </Card.Body>

              </Card>

            </Col>

          ))}

        </Row>

        {/* Xem tất cả */}
        <div className="text-center mt-5">

          <Button
            as={Link}
            to="/promotions"
            variant="outline-success"
          >
            Xem tất cả ưu đãi
          </Button>

        </div>

      </Container>
    </section>
  );
}

export default Promotions;