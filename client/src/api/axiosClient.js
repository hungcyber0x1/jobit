import axios from "axios";
import queryString from "query-string";
// import firebase from "firebase"
// Các phần logic Firebase đã được bỏ qua vì chúng đang bị comment

const axiosClient = axios.create({
  baseURL: `http://localhost:666`, // Đảm bảo đây là URL cơ sở chính xác
  headers: {
    "content-type": "application/json",
  },
  paramsSerializer: (params) => queryString.stringify(params),
});

// --- REQUEST INTERCEPTOR (Bộ chặn Yêu cầu) ---
axiosClient.interceptors.request.use(
  async (config) => {
    // const token = await getFirebasetoken(); // Logic Firebase đang bị comment
    const token = localStorage.getItem("token");

    if (token) {
      // CẬP NHẬT QUAN TRỌNG: Đổi 'authorization' thành 'Authorization' (chữ A in hoa)
      // Đây là tiêu đề HTTP chuẩn để gửi token Bearer.
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- RESPONSE INTERCEPTOR (Bộ chặn Phản hồi) ---
axiosClient.interceptors.response.use(
  (response) => {
    if (response && response.data) {
      return response.data;
    }
    return response;
  },
  (error) => {
    // Xử lý lỗi

    // Thêm logic xử lý lỗi 403 (Forbidden) ở đây
    if (error.response && error.response.status === 403) {
      console.error(
        "Lỗi 403 Forbidden: Yêu cầu bị từ chối do thiếu hoặc token không hợp lệ."
      );
      // Bạn có thể thêm logic chuyển hướng người dùng đến trang đăng nhập ở đây
      // if (window.location.pathname !== '/login') {
      //     window.location.href = '/login';
      // }
    }

    // Nếu có lỗi, đảm bảo lỗi được ném ra để hàm gọi (như trong checklogin.js) có thể bắt (catch) được
    throw error;
  }
);

export default axiosClient;
