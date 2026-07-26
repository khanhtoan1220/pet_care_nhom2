import { NavLink } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

import logo from "../../assets/images/petcare-logo.png";

import "../../assets/styles/footer.css"; 

function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Row className="gy-3">
          
          {/* Logo & giới thiệu */}
          <Col lg={4} md={12}>
            <img src={logo} alt="PetCare" className="footer-logo mb-2" />
            <p className="footer-text">Chăm sóc thú cưng bằng cả trái tim.</p>
            <p className="footer-text">
              PetCare giúp bạn dễ dàng tìm kiếm và đặt lịch các dịch vụ chăm sóc thú cưng nhanh chóng và tiện lợi.
            </p>
          </Col>

          {/* Điều hướng */}
          <Col lg={2} md={4} sm={6}>
            <h5 className="footer-title">Điều hướng</h5>
            <ul className="footer-list">
              <li><NavLink to="/">Trang chủ</NavLink></li>
              <li><NavLink to="/services">Dịch vụ</NavLink></li>
              <li><NavLink to="/branches">Cơ sở</NavLink></li>
              <li><NavLink to="/articles">Cẩm nang</NavLink></li>
            </ul>
          </Col>

          {/* Hỗ trợ */}
          <Col lg={2} md={4} sm={6}>
            <h5 className="footer-title">Hỗ trợ</h5>
            <ul className="footer-list">
              <li><NavLink to="/booking-lookup">Tra cứu lịch</NavLink></li>
              <li><NavLink to="/favorites">Yêu thích</NavLink></li>
              <li><NavLink to="/services">Đặt lịch</NavLink></li>
            </ul>
          </Col>

          {/* Liên hệ */}
          <Col lg={4} md={4}>
            <h5 className="footer-title">Liên hệ</h5>
            <div className="footer-contact-item">
              <FaMapMarkerAlt /> <span>TP. Hồ Chí Minh</span>
            </div>
            <div className="footer-contact-item">
              <FaPhoneAlt /> <span>0123 456 789</span>
            </div>
            <div className="footer-contact-item">
              <FaEnvelope /> <span>petcare@gmail.com</span>
            </div>
            
            <div className="social-group">
              <a href="#" className="social-icon"><FaFacebookF /></a>
              <a href="#" className="social-icon"><FaInstagram /></a>
              <a href="#" className="social-icon"><FaTiktok /></a>
            </div>
          </Col>

        </Row>

        <hr className="footer-divider" />

        {/* Copyright */}
        <div className="text-center pb-3 copyright-text">
          © 2026 PetCare. All Rights Reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;