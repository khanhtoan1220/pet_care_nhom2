import { Link, useLocation } from "react-router-dom";

function Navbar({ customBreadcrumbs }) {
  const location = useLocation();

  // Mapping đường dẫn tiếng Việt
  const pathMap = {
    services: "Dịch vụ",
    branches: "Cơ sở",
    booking: "Đặt lịch",
    "booking-success": "Xác nhận đặt lịch",
    "booking-lookup": "Tra cứu lịch",
    favorites: "Dịch vụ yêu thích",
    articles: "Cẩm nang",
  };

  const pathnames = location.pathname.split("/").filter((x) => x);

  if (location.pathname === "/") return null; // Không hiển thị ở trang chủ

  return (
    <div className="bg-gray-100 py-3 border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 text-sm text-gray-600 flex items-center gap-2">
        <Link to="/" className="hover:text-green-600 transition-colors">
          Trang chủ
        </Link>
        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
          const isLast = index === pathnames.length - 1;
          const displayName = pathMap[name] || name;

          return (
            <span key={name} className="flex items-center gap-2">
              <span className="text-gray-400">/</span>
              {isLast ? (
                <span className="font-semibold text-green-700 capitalize">
                  {displayName}
                </span>
              ) : (
                <Link to={routeTo} className="hover:text-green-600 transition-colors capitalize">
                  {displayName}
                </Link>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default Navbar;