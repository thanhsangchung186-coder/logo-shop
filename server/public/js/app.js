// Danh sách sản phẩm mẫu
const basePath = "https://thanhsangchung186-coder.github.io/logo-shop"; // đường dẫn gốc repo

const products = [
  {
    id: 1,
    name: "Logo Studio 1",
    price: 150000,
    image: '${basePath}/assets/logos/logo1.png'
  },
  {
    id: 2,
    name: "Logo iCoffe",
    price: 200000,
    image: '${basePath}/assets/logos/logo2.png'
  },
  {
    id: 3,
    name: "Logo Sudio 2",
    price: 150000,
    image: '${basePath}/assets/logos/logo3.png'
  },
  {
    id: 4,
    name: "Logo Photography",
    price: 200000,
    image: '${basePath}/assets/logos/logo4.png'
  }
];

// Render sản phẩm ra HTML
function renderProducts() {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.price.toLocaleString("vi-VN")} ₫</p>
      <button class="buy-btn" onclick="buyLogo(${p.id})">Mua ngay</button>
    `;

    container.appendChild(card);
  });
}

// Mua logo → hiện QR code
function buyLogo(productId) {
  const product = products.find(p => p.id === productId);

  if (!product) return;

  // QR code demo (ảnh tĩnh)
  // 👉 bạn thay '${basePath}/assets/qr-demo.png' bằng QR code thật (bank app tự tạo)
  const qrHTML = `
    <p>Bạn đang mua: <strong>${product.name}</strong></p>
    <img src='${basePath}/assets/qr-demo.png' alt="QR Code">
    <p>Giá: ${product.price.toLocaleString("vi-VN")} ₫</p>
  `;

  document.getElementById("qrCodeArea").innerHTML = qrHTML;
  document.getElementById("paymentModal").style.display = "flex";
}

// Đóng modal
function closeModal() {
  document.getElementById("paymentModal").style.display = "none";
}

// Render sản phẩm khi load trang
document.addEventListener("DOMContentLoaded", renderProducts);



