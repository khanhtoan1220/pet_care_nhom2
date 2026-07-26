// ======================
// IMPORT
// ======================

import { Container, Row, Col } from "react-bootstrap";

import ServiceCard from "../services/ServiceCard";

import useFetch from "../../hooks/useFetch";
import serviceApi from "../../services/serviceApi";

// ======================
// COMPONENT
// ======================

function FeaturedServices() {

  // Lấy danh sách dịch vụ
  const {
    data: services,
    loading,
    error,
  } = useFetch(serviceApi.getAll);

  // Đang tải
  if (loading) {
    return (
      <Container className="my-5 text-center">
        <h4>Đang tải dịch vụ...</h4>
      </Container>
    );
  }

  // Có lỗi
  if (error) {
    return (
      <Container className="my-5 text-center text-danger">
        <h4>{error}</h4>
      </Container>
    );
  }

  // Lọc dịch vụ nổi bật và CHỈ LẤY TỐI ĐA 4 MÓN
  const featuredServices = (services || [])
    .filter((service) => service.isFeatured)
    .slice(0, 4);

  return (
    <section className="py-5">

      <Container>

        <h2 className="text-center fw-bold mb-2">
          Dịch vụ nổi bật
        </h2>

        <p className="text-center text-muted mb-5">
          Những dịch vụ được khách hàng lựa chọn nhiều nhất
        </p>

        <Row className="g-4">

          {featuredServices.map((service) => (

            /* lg={3} giúp chia 12 cột thành 4 phần bằng nhau (12/3 = 4 card/hàng) */
            <Col
              key={service.id}
              lg={3}
              md={6}
            >
              <ServiceCard service={service} />
            </Col>

          ))}

        </Row>

      </Container>

    </section>
  );
}

export default FeaturedServices;