const API_URL = "http://localhost:5000/api";

// Локальное хранилище товаров (на случай, если GET /api/product ещё не добавлен на бэкенде)
let productsList = JSON.parse(localStorage.getItem("demo_products")) || [];

// --- Утилиты ---
function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast ${type}`;
  setTimeout(() => toast.classList.add("hidden"), 3500);
}

function getToken() {
  return localStorage.getItem("token");
}

function setToken(token) {
  localStorage.setItem("token", token);
}

function removeToken() {
  localStorage.removeItem("token");
}

// --- Переключение вкладок ---
document.querySelectorAll(".nav__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav__btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((t) => t.classList.add("hidden"));

    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.remove("hidden");
  });
});

// --- Управление модальными окнами ---
function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

document.getElementById("openLoginBtn").addEventListener("click", () => openModal("loginModal"));
document.getElementById("openRegisterBtn").addEventListener("click", () => openModal("registerModal"));

document.querySelectorAll(".modal__close").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});

// --- Авторизация и профиль (GET /api/user/me) ---
async function checkAuth() {
  const token = getToken();
  if (!token) {
    renderAuthState(null);
    return;
  }

  try {
    const res = await fetch(`${API_URL}/user/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      throw new Error("Сессия истекла");
    }

    const user = await res.json();
    renderAuthState(user);
  } catch (err) {
    removeToken();
    renderAuthState(null);
  }
}

function renderAuthState(user) {
  const authButtons = document.getElementById("authButtons");
  const userProfile = document.getElementById("userProfile");

  if (user) {
    authButtons.classList.add("hidden");
    userProfile.classList.remove("hidden");

    document.getElementById("userName").textContent = `${user.firstName} ${user.lastName}`;
    document.getElementById("userRole").textContent = user.role;
    document.getElementById("userAvatar").src =
      user.avatar || `https://ui-avatars.com{user.firstName}+${user.lastName}&background=2563eb&color=fff`;
  } else {
    authButtons.classList.remove("hidden");
    userProfile.classList.add("hidden");
  }
}

// --- Регистрация (POST /api/user/registration) ---
document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const payload = Object.fromEntries(formData.entries());

  try {
    const res = await fetch(`${API_URL}/user/registration`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Ошибка регистрации");

    setToken(data.token);
    renderAuthState(data.user);
    closeModal("registerModal");
    e.target.reset();
    showToast("Регистрация успешна!");
  } catch (err) {
    showToast(err.message, "error");
  }
});

// --- Вход (POST /api/user/login) ---
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const payload = Object.fromEntries(formData.entries());

  try {
    const res = await fetch(`${API_URL}/user/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Неверные данные");

    setToken(data.token);
    renderAuthState(data.user);
    closeModal("loginModal");
    e.target.reset();
    showToast(`Добро пожаловать, ${data.user.firstName}!`);
  } catch (err) {
    showToast(err.message, "error");
  }
});

// --- Выход ---
document.getElementById("logoutBtn").addEventListener("click", () => {
  removeToken();
  renderAuthState(null);
  showToast("Вы вышли из аккаунта");
});

// --- Создание товара (POST /api/product/create) ---
document.getElementById("createProductForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const raw = Object.fromEntries(formData.entries());

  // Приводим числовые поля к Number, как требует схема Mongoose
  const payload = {
    ...raw,
    price: Number(raw.price),
    quantity: Number(raw.quantity),
  };

  try {
    const res = await fetch(`${API_URL}/product/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken() || ""}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(typeof data === "string" ? data : data.message || "Ошибка создания");

    // Добавляем созданный товар в список и сохраняем локально
    productsList.unshift(data);
    localStorage.setItem("demo_products", JSON.stringify(productsList));

    e.target.reset();
    showToast("Смартфон успешно добавлен в базу!");
    renderProducts();

    // Переключаемся обратно на каталог
    document.querySelector('[data-tab="catalog"]').click();
  } catch (err) {
    showToast(err.message, "error");
  }
});

// --- Загрузка списка товаров ---
async function loadProducts() {
  try {
    // Пробуем запросить с бэкенда (если добавлен роут GET /api/product)
    const res = await fetch(`${API_URL}/product`);
    if (res.ok) {
      productsList = await res.json();
    }
  } catch (err) {
    console.log("Используется локальный кэш товаров, пока не добавлен GET /api/product");
  }
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const search = document.getElementById("searchInput").value.toLowerCase();
  const storage = document.getElementById("storageFilter").value;

  const filtered = productsList.filter((item) => {
    const matchText =
      item.brand.toLowerCase().includes(search) ||
      item.model.toLowerCase().includes(search) ||
      item.title.toLowerCase().includes(search);
    const matchStorage = !storage || item.storage === storage;
    return matchText && matchStorage;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1;">Товары не найдены. Добавьте первый смартфон во вкладке «Добавить товар»!</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p, index) => `
    <div class="product-card">
      <div>
        <span class="product-card__badge">${p.brand} • ${p.storage}</span>
        <h3 class="product-card__title">${p.title}</h3>
        <div class="product-card__meta">Модель: ${p.model} | Цвет: ${p.color} | В наличии: ${p.quantity} шт.</div>
        <div class="product-card__specs">
          ${p.specs?.screen ? `<div>📱 Экран: ${p.specs.screen}</div>` : ""}
          ${p.specs?.cpu ? `<div>⚙️ Процессор: ${p.specs.cpu}</div>` : ""}
          ${p.specs?.camera ? `<div>📸 Камера: ${p.specs.camera}</div>` : ""}
        </div>
      </div>
      <div class="product-card__footer">
        <span class="product-card__price">${Number(p.price).toLocaleString("ru-RU")} ₽</span>
        <button class="btn btn--outline btn--small" onclick="openProductDetails(${index})">Подробнее</button>
      </div>
    </div>
  `
    )
    .join("");
}

window.openProductDetails = function (index) {
  const p = productsList[index];
  if (!p) return;

  const body = document.getElementById("productModalBody");
  body.innerHTML = `
    <span class="product-card__badge">${p.brand} • ${p.storage}</span>
    <h2 style="margin-bottom: 10px;">${p.title}</h2>
    <p style="color: var(--text-muted); margin-bottom: 16px;">${p.description}</p>
    <div class="product-card__specs" style="line-height: 1.8;">
      <div><strong>Модель:</strong> ${p.model}</div>
      <div><strong>Цвет:</strong> ${p.color}</div>
      <div><strong>Память:</strong> ${p.storage}</div>
      <div><strong>Экран:</strong> ${p.specs?.screen || "—"}</div>
      <div><strong>Процессор:</strong> ${p.specs?.cpu || "—"}</div>
      <div><strong>Оперативная память:</strong> ${p.specs?.ram || "—"}</div>
      <div><strong>Камера:</strong> ${p.specs?.camera || "—"}</div>
      <div><strong>Батарея:</strong> ${p.specs?.battery || "—"}</div>
      <div><strong>ОС:</strong> ${p.specs?.os || "—"}</div>
    </div>
    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px;">
      <span style="font-size: 1.5rem; font-weight: 800;">${Number(p.price).toLocaleString("ru-RU")} ₽</span>
      <span style="color: var(--text-muted);">На складе: ${p.quantity} шт.</span>
    </div>
  `;
  openModal("productModal");
};

// Фильтры в реальном времени
document.getElementById("searchInput").addEventListener("input", renderProducts);
document.getElementById("storageFilter").addEventListener("change", renderProducts);

// Запуск при загрузке страницы
checkAuth();
loadProducts();
