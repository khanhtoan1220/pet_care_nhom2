import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

import useFetch from "../../hooks/useFetch";
import serviceApi from "../../services/serviceApi";

function Categories() {
  const { data: categories, loading, error } = useFetch(serviceApi.getCategories);

  if (loading) {
    return (
      <Container className="py-4 text-center">
        <p className="text-muted">Đang tải danh mục...</p>
      </Container>
    );
  }

  if (error) return null;

  // Lọc chỉ các danh mục đang hoạt động (isActive) và sắp xếp theo sortOrder
  const activeCategories = (categories || [])
    .filter((item) => item.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <section className="py-5 ">
      <Container>
        <h3 className="text-center fw-bold mb-2">Danh mục dịch vụ</h3>
        <p className="text-center text-muted mb-4">
          Lựa chọn nhóm dịch vụ phù hợp nhất cho thú cưng của bạn
        </p>

        <Row className="g-4 justify-content-center">
          {activeCategories.map((item) => (
            <Col key={item.id} xs={12} sm={6} md={4} lg={3}>
              <Card className="text-center h-100 border-0 shadow-sm p-2 category-card">
                <Card.Body className="d-flex flex-column align-items-center justify-content-between">
                  
                  {/* Icon dạng Emoji */}
                  <div className="fs-1 mb-2" role="img" aria-label={item.name}>
                    {item.icon}
                  </div>

                  {/* Tên danh mục */}
                  <div>
                    <Card.Title className="fs-5 fw-bold text-dark mb-1">
                      {item.name}
                    </Card.Title>

                    {/* Số lượng dịch vụ */}
                    <Card.Text className="text-muted small mb-3">
                      {item.serviceCount} dịch vụ sẵn có
                    </Card.Text>
                  </div>

                  {/* Nút Xem chi tiết danh mục */}
                  <Button
                    as={Link}
                    to={`/services?category=${item.slug}`}
                    variant="outline-success"
                    size="sm"
                    className="w-100 rounded-pill fw-semibold"
                  >
                    Xem dịch vụ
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

export default Categories;