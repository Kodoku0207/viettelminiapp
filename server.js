// server.js

// 1. Tải các thư viện đã cài đặt
const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

// 2. Cấu hình ứng dụng
const app = express();
const port = 8080; // Cổng API

// 3. Cấu hình Middleware
app.use(cors()); // Cho phép Mini App gọi API từ domain khác
app.use(express.json());

// 4. Cấu hình kết nối MySQL
// !!! HÃY ĐẢM BẢO THÔNG TIN NÀY CHÍNH XÁC !!!
const dbConfig = {
  host: "localhost",
  user: "root",
  password: "",
  database: "wordpress",
};

const pool = mysql.createPool(dbConfig);

// 5. API ENDPOINT: Lấy danh sách Gói Cước
// URL: http://localhost:8080/api/goi-cuoc
app.get("/api/wp_goi_cuoc", async (req, res) => {
  try {
    const connection = await pool.getConnection();

    // TRUY VẤN BẢNG 'wp_goi_cuoc'
    const [rows, fields] = await connection.execute(
      "SELECT * FROM wp_goi_cuoc"
    );

    connection.release();

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Lỗi khi truy vấn CSDL:", error);
    res.status(500).json({
      success: false,
      message: "Lỗi máy chủ nội bộ",
      details: error.message,
    });
  }
});

// API: Lấy chi tiết gói cước theo ID
// URL: http://localhost:8080/api/wp_goi_cuoc/:id
app.get("/api/wp_posts/:post_id", async (req, res) => {
  const { post_id } = req.params;

  try {
    const connection = await pool.getConnection();

    const [rows, fields] = await connection.execute(
      "SELECT * FROM wp_goi_cuoc JOIN wp_posts ON wp_goi_cuoc.post_id = wp_posts.ID WHERE wp_goi_cuoc.post_id = ?",
      [post_id]
    );

    connection.release();
    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Lỗi khi truy vấn CSDL:", error);
    res.status(500).json({
      success: false,
      message: "Lỗi máy chủ nội bộ",
      details: error.message,
    });
  }
});

// 6. Khởi động máy chủ API
app.listen(port, "0.0.0.0", () => {
  console.log(
    `Backend API đang chạy tại https://merriest-kathie-overcourteously.ngrok-free.dev`
  );
});
