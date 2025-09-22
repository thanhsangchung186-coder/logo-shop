// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware: phục vụ file tĩnh trong thư mục "public"
app.use(express.static(path.join(__dirname, "public")));

// --- Route chính: load index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// --- (Tuỳ chọn) API trả về danh sách sản phẩm nếu sau này muốn dùng fetch
app.get("/api/products", (req, res) => {
  const products = [
    {
      id: 1,
      name: "Logo Studio 1",
      price: 1500000,
      image: "/assets/logos/logo1.png"
    },
    {
      id: 2,
      name: "Logo iCoffe",
      price: 2000000,
      image: "/assets/logos/logo2.png"
    },
    {
      id: 3,
      name: "Logo Sudio 2",
      price: 1500000,
      image: "/assets/logos/logo3.png"
    }
  ];
  res.json(products);
});

// --- Start server
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});


