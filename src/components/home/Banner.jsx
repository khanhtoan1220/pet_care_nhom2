import { Container, Row, Col, Button } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import heroImage from "../../assets/images/banner/hero-pets.png";

function Banner() {
  return (
    <section className="banner">

      <Container>

        <Row className="align-items-center">

          {/* Nội dung bên trái */}
          <Col lg={6}>

            <span className="banner-tag">
              🐾 Chào mừng đến với PetCare
            </span>

            <h1 className="banner-title">
              Chăm sóc thú cưng
              <br />
              bằng cả trái tim
            </h1>

            <p className="banner-description">
              Đặt lịch nhanh chóng cho các dịch vụ tắm spa,
              cắt tỉa lông, khám sức khỏe, khách sạn
              và nhiều dịch vụ khác dành cho thú cưng.
            </p>

            <div className="d-flex gap-3 mt-4">

  <Button
    as={NavLink}
    to="/services"
    variant="success"
    size="lg"
  >
    Đặt lịch ngay
  </Button>

  <Button
    as={NavLink}
    to="/services"
    variant="outline-success"
    size="lg"
  >
    Xem dịch vụ
  </Button>

</div>

          </Col>

          {/* Ảnh bên phải */}
          <Col lg={6} className="text-center">

            <img
              src={heroImage}
              alt="PetCare"
              className="banner-image"
            />

          </Col>

        </Row>

      </Container>

    </section>
  );
}

export default Banner;