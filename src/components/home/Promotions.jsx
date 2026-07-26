import { Container, Row, Col, Card, Badge, Button } from "react-bootstrap";
import { FaTag, FaRegClock } from "react-icons/fa";
import { Link } from "react-router-dom";

import useFetch from "../../hooks/useFetch";
import promotionApi from "../../services/promotionApi";

function Promotions() {
  const { data: promotions, loading, error } = useFetch(promotionApi.getAll);

  if (loading || error || !promotions || promotions.length === 0) return null;

  // Lọc lấy những ưu đãi đang hoạt động
  const activePromotions = promotions.filter((promo) => promo.isActive);

  return (
    <section className="py-5">
      <Container>
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h3 className="fw-bold mb-1">Ưu đãi hấp dẫn 🔥</h3>
            <p className="text-muted mb-0">Săn ngay voucher giảm giá cho dịch vụ yêu thích</p>
          </div>
        </div>

        <Row className="g-4">
          {activePromotions.map((item) => (
            <Col key={item.id} md={6} lg={4}>
              <Card className="h-100 border-0 shadow-sm overflow-hidden">
                <Card.Body className="p-4 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <Badge bg="danger" className="px-3 py-2 fs-6 rounded-pill">
                        Giảm {item.discount}
                      </Badge>

                      <span className="text-muted small d-flex align-items-center gap-1">
                        <FaRegClock /> HSD: {item.expiryDate || "Đang cập nhật"}
                      </span>
                    </div>

                    <Card.Title className="fw-bold fs-5 mb-2">{item.title}</Card.Title>
                    <Card.Text className="text-muted small mb-3">{item.description}</Card.Text>
                  </div>

                  <div className="pt-3 border-top d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-1 text-success fw-bold">
                      <FaTag /> Mã: <span className="text-dark bg-light px-2 py-1 rounded border">{item.code}</span>
                    </div>

                    <Button
                      as={Link}
                      to="/booking"
                      variant="success"
                      size="sm"
                      className="rounded-pill px-3"
                    >
                      Dùng ngay
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Promotions;