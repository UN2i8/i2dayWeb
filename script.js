const productsGrid = document.getElementById("productsGrid");
const productsEmpty = document.getElementById("productsEmpty");

async function loadProducts() {
  try {
    const response = await fetch("products.json", { cache: "no-store" });
    if (!response.ok) throw new Error("無法讀取商品資料");
    const products = await response.json();
    renderProducts(products);
  } catch (err) {
    console.error(err);
    productsGrid.innerHTML = "<p class='empty-state'>商品資料載入失敗，請稍後重試。</p>";
  }
}

function renderProducts(products) {
  const activeProducts = Array.isArray(products) ? products.filter((p) => p.status === "active") : [];
  if (activeProducts.length === 0) {
    productsGrid.innerHTML = "";
    productsEmpty.classList.remove("hidden");
    return;
  }

  productsEmpty.classList.add("hidden");
  productsGrid.innerHTML = "";

  activeProducts.forEach((product) => {
    const { name, image, description, link, promoCode, startDate, endDate } = product;

    const card = document.createElement("article");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = image;
    img.alt = `${name} 團購商品圖片`;
    card.appendChild(img);

    const content = document.createElement("div");
    content.className = "product-content";

    const title = document.createElement("h3");
    title.className = "product-title";
    title.textContent = name;

    const desc = document.createElement("p");
    desc.className = "product-description";
    desc.textContent = description;

    const meta = document.createElement("div");
    meta.className = "product-meta";
    meta.innerHTML = `
      <span><strong>優惠代碼：</strong>${promoCode}</span>
      <span><strong>團購日期：</strong>${formatDate(startDate)} ～ ${formatDate(endDate)}</span>
    `;

    if (product.note) {
      const note = document.createElement("p");
      note.className = "product-note";
      note.textContent = product.note;
      content.appendChild(note);
    }

    const action = document.createElement("div");
    action.className = "product-action";

    const buyLink = document.createElement("a");
    buyLink.className = "buy-button";
    buyLink.textContent = "前往購買";
    buyLink.href = link;
    buyLink.target = "_blank";
    buyLink.rel = "noopener noreferrer";

    const status = document.createElement("div");
    status.className = "status-badge";
    status.textContent = "進行中";

    action.appendChild(buyLink);
    action.appendChild(status);

    content.appendChild(title);
    content.appendChild(desc);
    content.appendChild(meta);
    content.appendChild(action);
    card.appendChild(content);
    productsGrid.appendChild(card);
  });
}

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  return date.toLocaleDateString("zh-Hant-TW", { year: "numeric", month: "2-digit", day: "2-digit" });
}

loadProducts();
