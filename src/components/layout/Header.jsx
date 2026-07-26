import { NavLink } from "react-router-dom";
import { Container, Nav, Navbar, Button } from "react-bootstrap";

// Import logo
import logo from "../../assets/images/petcare-logo.png";

function Header() {
  return (
    <Navbar
      expand="lg"
      bg="white"
      sticky="top"
      className="shadow-sm py-2"
    >
      <Container>

        {/* Logo */}
        {/* Logo */}
<Navbar.Brand
  as={NavLink}
  to="/"
  className="d-flex align-items-center"
>
  <img
    src={logo}
    alt="PetCare Logo"
    style={{
      height: "70px",
      width: "auto",
    }}
  />
</Navbar.Brand>

        {/* Nút menu mobile */}
        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">

          {/* Menu */}
          <Nav className="mx-auto">

            <Nav.Link as={NavLink} to="/">
              Trang chủ
            </Nav.Link>

            <Nav.Link as={NavLink} to="/services">
              Dịch vụ
            </Nav.Link>

            <Nav.Link as={NavLink} to="/branches">
              Cơ sở
            </Nav.Link>

            <Nav.Link as={NavLink} to="/favorites">
              Yêu thích
            </Nav.Link>

            <Nav.Link as={NavLink} to="/articles">
              Cẩm nang
            </Nav.Link>

          </Nav>

          {/* Button */}
          <Button
            as={NavLink}
            to="/services"
            variant="success"
            className="px-4 rounded-pill"
          >
            Đặt lịch
          </Button>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default Header;