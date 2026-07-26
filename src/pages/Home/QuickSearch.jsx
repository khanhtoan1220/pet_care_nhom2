// ======================
// IMPORT
// ======================

import { useState } from "react";
import {
  Container,
  Card,
  Row,
  Col,
  Form,
  Button,
  Modal,
  Badge,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import useFetch from "../../hooks/useFetch";
import petTypeApi from "../../services/petTypeApi";
import serviceApi from "../../services/serviceApi";
import branchApi from "../../services/branchApi";

// ======================
// COMPONENT
// ======================

function QuickSearch() {
  const navigate = useNavigate();

  // ======================
  // CALL API
  // ======================

  const { data: petTypes } = useFetch(petTypeApi.getAll);
  const { data: categories } = useFetch(serviceApi.getCategories);
  const { data: branches } = useFetch(branchApi.getAll);
  const { data: services } = useFetch(serviceApi.getAll);

  // ======================
  // STATE
  // ======================

  const [keyword, setKeyword] = useState("");
  const [petType, setPetType] = useState(""); // Lưu Tên loại thú cưng (e.g., "Chó")
  const [service, setService] = useState(""); // Lưu ID danh mục dịch vụ
  const [branch, setBranch] = useState("");   // Lưu ID chi nhánh
  const [date, setDate] = useState("");       // Lưu ngày sử dụng

  // State điều khiển Modal kết quả
  const [showModal, setShowModal] = useState(false);
  const [searchResults, setSearchResults] = useState([]);

  // ======================
  // EVENT
  // ======================

  const handleSearch = (e) => {
    e.preventDefault();

    try {
      // 1. Lấy thông tin loại thú cưng chọn từ dropdown
      const selectedPetObj = Array.isArray(petTypes)
        ? petTypes.find((p) => p.name === petType)
        : null;

      const targetId = selectedPetObj?.id ? String(selectedPetObj.id) : "";
      const targetName = (petType || "").toLowerCase().trim();
      const targetValue = (selectedPetObj?.value || "").toLowerCase().trim();
      const searchKeyword = (keyword || "").toLowerCase().trim();

      // 2. Lọc danh sách dịch vụ (An toàn 100% với mọi kiểu dữ liệu)
      const filtered = (services || []).filter((item) => {
        const itemName = String(item.name || "").toLowerCase();
        const itemDesc = String(item.description || "").toLowerCase();

        // Chuyển đổi item.petType an toàn (dù nó là String, Number hay Object)
        let itemPetTypeStr = "";
        if (typeof item.petType === "string") {
          itemPetTypeStr = item.petType.toLowerCase();
        } else if (typeof item.petType === "number") {
          itemPetTypeStr = String(item.petType);
        } else if (typeof item.petType === "object" && item.petType !== null) {
          itemPetTypeStr = String(item.petType.name || item.petType.value || item.petType.id || "").toLowerCase();
        }

        // 2.1. Kiểm tra Từ khóa gõ tay
        const matchKeyword = !searchKeyword
          ? true
          : itemName.includes(searchKeyword) || itemDesc.includes(searchKeyword);

        // 2.2. Kiểm tra Danh mục dịch vụ (categoryId)
        const itemCatId = String(item.categoryId || item.serviceCategoryId || "");
        const matchCategory = !service ? true : itemCatId === String(service);

        // 2.3. Kiểm tra Loại thú cưng (Khớp ID, Tên, Value hoặc Tên dịch vụ)
        const matchPetType = !petType
          ? true
          : (
              (item.petTypeId && String(item.petTypeId) === targetId) ||
              (Array.isArray(item.petTypeIds) &&
                item.petTypeIds.some((id) => String(id) === targetId)) ||
              (itemPetTypeStr && (itemPetTypeStr === targetName || itemPetTypeStr === targetId)) ||
              (targetValue && itemPetTypeStr === targetValue) ||
              (targetName && itemName.includes(targetName))
            );

        // 2.4. Kiểm tra Chi nhánh
        const matchBranch = !branch
          ? true
          : (
              (item.branchId && String(item.branchId) === String(branch)) ||
              (Array.isArray(item.branchIds) &&
                item.branchIds.some((id) => String(id) === String(branch)))
            );

        return matchKeyword && matchCategory && matchPetType && matchBranch;
      });

      setSearchResults(filtered);
      setShowModal(true); // Bật Modal
    } catch (error) {
      console.error("Lỗi khi lọc tìm kiếm:", error);
    }
  };

  // ======================
  // UI
  // ======================

  return (
    <section className="my-5">
      <Container>
        <Card className="border-0 shadow rounded-4 p-4">
          <h2 className="text-center fw-bold mb-4">🔍 Tìm kiếm nhanh</h2>

          <Form onSubmit={handleSearch}>
            {/* Từ khóa */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Từ khóa</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ví dụ: Spa, Cắt tỉa lông, Tiêm phòng..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </Form.Group>

            {/* Bộ lọc */}
            <Row className="g-3">
              {/* 1. Loại thú cưng */}
              <Col lg={3} md={6}>
                <Form.Group>
                  <Form.Label className="fw-semibold">Loại thú cưng</Form.Label>
                  <Form.Select
                    value={petType}
                    onChange={(e) => setPetType(e.target.value)}
                  >
                    <option value="">Tất cả</option>
                    {Array.isArray(petTypes) &&
                      petTypes.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.icon ? `${item.icon} ` : ""}{item.name}
                        </option>
                      ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              {/* 2. Dịch vụ (Danh mục) */}
              <Col lg={3} md={6}>
                <Form.Group>
                  <Form.Label className="fw-semibold">Dịch vụ</Form.Label>
                  <Form.Select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    <option value="">Tất cả</option>
                    {Array.isArray(categories) &&
                      categories.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              {/* 3. Chi nhánh */}
              <Col lg={3} md={6}>
                <Form.Group>
                  <Form.Label className="fw-semibold">Chi nhánh</Form.Label>
                  <Form.Select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                  >
                    <option value="">Tất cả</option>
                    {Array.isArray(branches) &&
                      branches.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              {/* 4. Ngày sử dụng */}
              <Col lg={3} md={6}>
                <Form.Group>
                  <Form.Label className="fw-semibold">Ngày sử dụng</Form.Label>
                  <Form.Control
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="text-center mt-4">
              <Button type="submit" variant="success" size="lg" className="px-4 fw-bold">
                🔍 Tìm kiếm
              </Button>
            </div>
          </Form>
        </Card>
      </Container>

      {/* MODAL KẾT QUẢ */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        size="lg"
        centered
        scrollable
      >
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold fs-4">
            🔍 Kết quả tìm kiếm ({searchResults.length} dịch vụ)
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="p-4">
          {searchResults.length === 0 ? (
            <div className="text-center py-5">
              <p className="fs-1 mb-2">🐶🐱❓</p>
              <h5 className="fw-bold text-secondary">
                Không tìm thấy dịch vụ phù hợp
              </h5>
              <p className="text-muted small">
                Vui lòng thử thay đổi từ khóa hoặc bộ lọc khác!
              </p>
            </div>
          ) : (
            <Row className="g-3">
              {searchResults.map((item) => (
                <Col key={item.id} md={6}>
                  <Card className="h-100 border shadow-sm rounded-3 overflow-hidden">
                    {item.image && (
                      <Card.Img
                        variant="top"
                        src={item.image}
                        style={{ height: "160px", objectFit: "cover" }}
                      />
                    )}
                    <Card.Body className="d-flex flex-column justify-content-between p-3">
                      <div>
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <h6 className="fw-bold text-dark mb-0">{item.name}</h6>
                          <Badge bg="success" className="px-2 py-1">
                            {item.price
                              ? `${Number(item.price).toLocaleString("vi-VN")} đ`
                              : "Liên hệ"}
                          </Badge>
                        </div>
                        <p className="text-muted small mb-3">
                          {item.description || "Dịch vụ chăm sóc thú cưng chất lượng cao."}
                        </p>
                      </div>

                      <div className="pt-2 border-top mt-auto">
                        <Button
                          variant="outline-success"
                          size="sm"
                          className="w-100 fw-semibold"
                          onClick={() => {
                            setShowModal(false);
                            navigate(
                              `/booking/${item.id}${date ? `?date=${date}` : ""}`
                            );
                          }}
                        >
                          📅 Đặt lịch ngay
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Modal.Body>

        <Modal.Footer className="border-0 pt-0">
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Đóng
          </Button>
        </Modal.Footer>
      </Modal>
    </section>
  );
}

export default QuickSearch;