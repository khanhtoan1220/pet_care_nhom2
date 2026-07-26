// ======================
// IMPORT
// ======================

import { Card, Button, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";

// ======================
// COMPONENT
// ======================

function ServiceCard({ service }) {

  return (

    <Card className="h-100 shadow-sm border-0 rounded-4">

      {/* Ảnh dịch vụ */}
      <Card.Img
        variant="top"
        src={service.thumbnail}
        alt={service.name}
        style={{
          height: "220px",
          objectFit: "cover",
        }}
      />

      <Card.Body className="d-flex flex-column">

        {/* Đánh giá */}
        <div className="d-flex justify-content-between align-items-center mb-2">

          <Badge bg="warning" text="dark">
            ⭐ {service.rating}
          </Badge>

          <small className="text-muted">
            {service.reviewCount} đánh giá
          </small>

        </div>

        {/* Tên dịch vụ */}
        <Card.Title
          className="fw-bold"
          style={{
            minHeight: "55px",
          }}
        >
          {service.name}
        </Card.Title>

        {/* Thời lượng */}
        <Card.Text className="text-muted mb-2">

          ⏱ {service.duration} phút

        </Card.Text>

        {/* Giá */}

        <div className="mb-3">

          {service.discountPrice ? (

            <>

              <div
                className="text-decoration-line-through text-muted"
              >

                {service.price.toLocaleString()} đ

              </div>

              <div
                className="fs-5 fw-bold text-danger"
              >

                {service.discountPrice.toLocaleString()} đ

              </div>

            </>

          ) : (

            <div
              className="fs-5 fw-bold text-success"
            >

              {service.price.toLocaleString()} đ

            </div>

          )}

        </div>

        {/* Button */}

        <Button
          as={Link}
          to={`/services/${service.id}`}
          variant="success"
          className="mt-auto"
        >

          Xem chi tiết

        </Button>

      </Card.Body>

    </Card>

  );

}

export default ServiceCard;