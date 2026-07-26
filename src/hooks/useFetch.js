import { useEffect, useState } from "react";

function useFetch(fetchFunction) {

  // Lưu dữ liệu trả về từ API
  const [data, setData] = useState([]);

  // Trạng thái đang tải dữ liệu
  const [loading, setLoading] = useState(true);

  // Lưu lỗi nếu có
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchData = async () => {

      try {

        const response = await fetchFunction();

        setData(response.data);

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);

      }

    };

    fetchData();

  }, []);

  return {
    data,
    loading,
    error,
  };

}

export default useFetch;