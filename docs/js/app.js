// ====== Cấu hình đường dẫn gốc cho GitHub Pages ======
const basePath = "https://thanhsangchung186-coder.github.io/logo-shop";

// ====== Danh sách sản phẩm mẫu ======
const products = [
  {
    id: 1,
    name: "Logo Studio 1",
    price: 150000,
    image: `${basePath}/assets/logos/logo1.PNG`
  },
  {
    id: 2,
    name: "Logo iCoffe",
    price: 200000,
    image: `${basePath}/assets/logos/logo2.PNG`
  },
  {
    id: 3,
    name: "Logo Studio 2",
    price: 150000,
    image: `${basePath}/assets/logos/logo3.PNG`
  },
  {
    id: 4,
    name: "Logo Photography",
    price: 200000,
    image: `${basePath}/assets/logos/logo4.PNG`
  }
];

// ====== Render sản phẩm ra HTML ======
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

// ====== Mua logo → hiện QR code ======
function buyLogo(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const qrHTML = `
    <p>Bạn đang mua: <strong>${product.name}</strong></p>
    <img src="${basePath}/assets/qr-demo.png" alt="QR Code">
    <p>Giá: ${product.price.toLocaleString("vi-VN")} ₫</p>
  `;

  document.getElementById("qrCodeArea").innerHTML = qrHTML;
  document.getElementById("paymentModal").style.display = "flex";
}

// ====== Đóng modal ======
function closeModal() {
  document.getElementById("paymentModal").style.display = "none";
}

// ====== Render sản phẩm khi load trang ======
document.addEventListener("DOMContentLoaded", renderProducts);




