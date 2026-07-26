import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { FaMapMarkerAlt, FaPhoneAlt, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

import useFetch from "../../hooks/useFetch";
import branchApi from "../../services/branchApi";

function FeaturedBranches() {
  const { data: branches, loading, error } = useFetch(branchApi.getAll);

  if (loading || error || !branches || branches.length === 0) return null;

  // Lấy tối đa 3 chi nhánh đầu tiên hiển thị trên trang chủ
  const featuredList = branches.slice(0, 3);

  return (
    <section className="py-5 bg-light">
      <Container>
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h3 className="fw-bold mb-1">Hệ thống cơ sở 📍</h3>
            <p className="text-muted mb-0">Tìm chi nhánh PetCare gần bạn nhất</p>
          </div>

          <Button
            as={Link}
            to="/branches"
            variant="outline-success"
            className="rounded-pill px-3"
          >
            Xem tất cả
          </Button>
        </div>

        <Row className="g-4">
          {featuredList.map((branch) => (
            <Col key={branch.id} md={6} lg={4}>
              <Card className="h-100 border-0 shadow-sm overflow-hidden">
                {/* Ảnh chi nhánh */}
                <Card.Img
                  variant="top"
                  src={branch.image || "https://placehold.co/600x400?text=PetCare+Branch"}
                  alt={branch.name}
                  style={{ height: "180px", objectFit: "cover" }}
                />

                <Card.Body className="p-4 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <Card.Title className="fw-bold fs-5 mb-0">
                        {branch.name}
                      </Card.Title>
                      
                      <Badge bg="warning" text="dark" className="d-flex align-items-center gap-1">
                        <FaStar /> {branch.rating || "5.0"}
                      </Badge>
                    </div>

                    <p className="text-muted small mb-2 d-flex align-items-start gap-2">
                      <FaMapMarkerAlt className="text-success mt-1 flex-shrink-0" />
                      <span>{branch.address}</span>
                    </p>

                    <p className="text-muted small mb-3 d-flex align-items-center gap-2">
                      <FaPhoneAlt className="text-success flex-shrink-0" />
                      <span>{branch.phone}</span>
                    </p>
                  </div>

                  <Button
                    as={Link}
                    to={`/branches/${branch.id}`}
                    variant="success"
                    size="sm"
                    className="w-100 rounded-pill mt-2"
                  >
                    Xem chi tiết & Đặt lịch
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default FeaturedBranches;