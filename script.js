const ADMIN_USER = "Freigeist147";
const ADMIN_PASS = "Fabse1407!";
const SETTINGS_KEY = "freigeist-shop-settings";
const PRODUCTS_KEY = "freigeist-products";

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const productGrid = document.querySelector("[data-product-grid]");
const cartDrawer = document.querySelector("[data-cart-drawer]");
const cartBackdrop = document.querySelector("[data-cart-backdrop]");
const cartItems = document.querySelector("[data-cart-items]");
const cartTotal = document.querySelector("[data-cart-total]");
const cartCount = document.querySelector("[data-cart-count]");
const cartCountMobile = document.querySelector("[data-cart-count-mobile]");
const paymentMethod = document.querySelector("[data-payment-method]");
const checkoutNote = document.querySelector("[data-checkout-note]");
const adminPanel = document.querySelector("[data-admin-panel]");
const adminBackdrop = document.querySelector("[data-admin-backdrop]");
const adminForm = document.querySelector("[data-admin-form]");
const adminLogin = document.querySelector("[data-admin-login]");
const adminContent = document.querySelector("[data-admin-content]");
const adminList = document.querySelector("[data-admin-list]");
const adminSubmit = document.querySelector("[data-admin-submit]");
const settingsForm = document.querySelector("[data-settings-form]");
const loginNote = document.querySelector("[data-login-note]");
const productTotal = document.querySelector("[data-product-total]");
const activeCollectionLabel = document.querySelector("[data-active-collection]");
const globalCodeLabel = document.querySelector("[data-global-code-label]");
const shopEmpty = document.querySelector("[data-shop-empty]");
const shopKicker = document.querySelector("[data-shop-kicker]");
const shopTitle = document.querySelector("[data-shop-title]");
const shopTitleOutline = document.querySelector("[data-shop-title-outline]");
const tickerTrack = document.querySelector("[data-ticker-track]");
const collectionSwitcher = document.querySelector("[data-collection-switcher]");
const launchOverlay = document.querySelector("[data-launch-overlay]");
const launchText = document.querySelector("[data-launch-text]");
const launchTimer = document.querySelector("[data-launch-timer]");

const teeSizes = ["S", "M", "L", "XL"];
const oneSize = ["One Size"];
const productImageSet = (number) => [
  `assets/products/freigeist-${number}-front.jpg`,
  `assets/products/freigeist-${number}-back.jpg`,
  `assets/products/freigeist-${number}-detail.jpg`,
];

const makeProduct = (number, name, collection, price = 49) => ({
  id: `tee-${number}`,
  name,
  collection,
  description: `${collection} / T-Shirt`,
  price,
  discount: 0,
  sale: false,
  sizes: teeSizes,
  images: productImageSet(number),
});

const accessory = (id, name, collection, image, price) => ({
  id,
  name,
  collection,
  description: `${collection} / One Size`,
  price,
  discount: 0,
  sale: false,
  sizes: oneSize,
  images: [image],
});

const defaultSettings = {
  ticker: ["DROP 01 - LIVE", "CODE: FREI20", "-20 % AUF ALLES", "CURATED BY NORTHBOUNDFABI", "SHIPPING WELTWEIT"],
  globalCode: "FREI20",
  globalDiscount: 20,
  launchEnabled: false,
  launchText: "Release",
  launchAt: "2026-07-14T00:01",
};

const defaultProducts = [
  {
    id: "sweater-5",
    name: "Northern Legends Sweater",
    collection: "Northern Legends",
    description: "Northern Legends / Heavy Cotton",
    price: 89,
    discount: 0,
    sale: false,
    sizes: teeSizes,
    images: productImageSet(5),
  },
  accessory("necklace-moontrip", "Moontrip Necklace", "Ketten", "assets/products/freigeist-7-item-1.jpg", 39),
  accessory("necklace-desert", "Desert Spirit Necklace", "Ketten", "assets/products/freigeist-7-item-2.jpg", 39),
  accessory("necklace-roots", "Roots Necklace", "Ketten", "assets/products/freigeist-7-item-3.jpg", 39),
  accessory("cap-moontrip", "Moontrip Cap", "Caps", "assets/products/freigeist-8-item-1.jpg", 34),
  accessory("cap-desert", "Desert Spirit Cap", "Caps", "assets/products/freigeist-8-item-2.jpg", 34),
  accessory("cap-roots", "Roots Cap", "Caps", "assets/products/freigeist-8-item-3.jpg", 34),
  makeProduct(9, "Moontrip Forever", "Moontrip"),
  makeProduct(10, "Cosmic Tide", "Moontrip"),
  makeProduct(11, "Lunar Drift", "Moontrip"),
  makeProduct(12, "Ride The Galaxy", "Moontrip"),
  makeProduct(13, "Out Of This World", "Moontrip"),
  makeProduct(17, "Endless Highway", "Desert Spirit"),
  makeProduct(18, "Sunset Outlaw", "Desert Spirit"),
  makeProduct(19, "Dust & Freedom", "Desert Spirit"),
  makeProduct(20, "Lone Coyote", "Desert Spirit"),
  makeProduct(22, "Lantern Spirit", "Dreamwalker"),
  makeProduct(23, "Cyber Neko", "Dreamwalker"),
  makeProduct(24, "Void Dreams", "Dreamwalker"),
  makeProduct(25, "Night Caller", "Dreamwalker"),
  makeProduct(26, "Sakura Ghost", "Dreamwalker"),
  makeProduct(27, "Neon Ronin", "Dreamwalker"),
  makeProduct(29, "Born From Waves", "Horizon"),
  makeProduct(30, "High Life", "Horizon"),
  makeProduct(31, "High Vibes", "Horizon"),
  makeProduct(33, "Summer Horizon", "Horizon"),
  makeProduct(35, "Ocean Spirit", "Horizon"),
  makeProduct(36, "Mountain Soul", "Roots"),
  makeProduct(37, "Wild Trails Black", "Roots"),
  makeProduct(38, "Deep Roots", "Roots"),
  makeProduct(40, "Oni Dreams", "Dreamwalker"),
  makeProduct(41, "Midnight Kitsune", "Dreamwalker"),
  makeProduct(42, "Sakura Ghost Classic", "Dreamwalker"),
  makeProduct(43, "Silent Forest Black", "Roots"),
  makeProduct(44, "Into The Unknown Black", "Roots"),
  makeProduct(45, "Into The Unknown Green", "Roots"),
  makeProduct(46, "Wild Trails Black Sand", "Roots"),
  makeProduct(47, "Wild Trails Green", "Roots"),
  makeProduct(48, "Mountain Soul Green", "Roots"),
  makeProduct(49, "Silent Forest Green", "Roots"),
  makeProduct(50, "Cosmic Drift", "Moontrip"),
  makeProduct(51, "Stardust Motel", "Moontrip"),
  makeProduct(52, "Good Trip", "Moontrip"),
  makeProduct(53, "Ride The Galaxy Classic", "Moontrip"),
  makeProduct(54, "Moontrip Classic", "Moontrip"),
  makeProduct(55, "Coastal Soul", "Waves"),
  makeProduct(56, "Beyond The Horizon", "Wanderlust"),
  makeProduct(57, "Northbound Spirit", "Explore"),
  makeProduct(58, "Freedom On Wheels", "Road Trip"),
  makeProduct(59, "Wild & Free", "Adventure"),
];

let products = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || "null") || defaultProducts;
let settings = { ...defaultSettings, ...(JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null") || {}) };
let cart = [];
let adminUnlocked = false;
let selectedCollection = null;
let launchInterval;

const money = (value) => `${value.toFixed(0)} EUR`;
const productImages = (product) => product.images || [product.image].filter(Boolean);
const productMainImage = (product) => productImages(product)[0] || "";
const productDiscount = (product) => Number(product.discount || 0);
const activeDiscount = (product) => productDiscount(product) || Number(settings.globalDiscount || 0);
const salePrice = (product) => Math.max(0, product.price * (1 - activeDiscount(product) / 100));
const productIsSale = (product) => product.sale || productDiscount(product) > 0;

const saveState = () => {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 28);
};

const observeReveals = () => {
  const revealElements = document.querySelectorAll(".reveal:not(.is-observed)");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealElements.forEach((element) => {
    element.classList.add("is-observed");
    revealObserver.observe(element);
  });
};

const applySettings = () => {
  const tickerItems = settings.ticker.filter(Boolean);
  tickerTrack.innerHTML = [...tickerItems, ...tickerItems]
    .map((item) => `<span>${item}</span>`)
    .join("");
  globalCodeLabel.textContent = settings.globalCode ? `CODE: ${settings.globalCode}` : "NO GLOBAL CODE";

  settingsForm.elements.ticker.value = tickerItems.join("\n");
  settingsForm.elements.globalCode.value = settings.globalCode;
  settingsForm.elements.globalDiscount.value = settings.globalDiscount;
  settingsForm.elements.launchEnabled.checked = settings.launchEnabled;
  settingsForm.elements.launchText.value = settings.launchText;
  settingsForm.elements.launchAt.value = settings.launchAt;

  updateLaunchMode();
};

const productsForCurrentView = () => {
  if (!selectedCollection) return [];
  if (selectedCollection === "Sale") return products.filter(productIsSale);
  return products.filter((product) => product.collection === selectedCollection);
};

const renderProducts = () => {
  const visibleProducts = productsForCurrentView();
  productGrid.hidden = visibleProducts.length === 0;
  shopEmpty.hidden = visibleProducts.length !== 0;

  if (!selectedCollection) {
    shopEmpty.textContent = "Wähle oben eine Collection aus. Dann siehst du nur die Artikel aus dieser Collection.";
    activeCollectionLabel.textContent = "COLLECTION WÄHLEN";
    productTotal.textContent = `${products.length} STÜCK`;
    shopTitleOutline.textContent = "Curated";
    shopTitle.textContent = "Gear.";
    return;
  }

  shopEmpty.textContent =
    selectedCollection === "Sale" ? "Aktuell ist kein Artikel im Sale." : `Keine Artikel in ${selectedCollection}.`;
  activeCollectionLabel.textContent = selectedCollection.toUpperCase();
  productTotal.textContent = `${visibleProducts.length} STÜCK`;
  shopTitleOutline.textContent = selectedCollection === "Sale" ? "Sale" : selectedCollection;
  shopTitle.textContent = selectedCollection === "Sale" ? "Pieces." : "Collection.";
  shopKicker.textContent = selectedCollection === "Sale" ? "II · Sale" : "II · Collection";

  productGrid.innerHTML = visibleProducts
    .map((product, index) => {
      const discount = activeDiscount(product);
      const discounted = discount > 0;
      return `
        <article class="product-card reveal ${productIsSale(product) ? "is-sale" : ""}" data-product-id="${product.id}">
          <div class="product-card-top">
            <span>DROP 01 / ${String(index + 1).padStart(3, "0")}</span>
            <span>${product.sizes.length === 1 ? "ONE SIZE" : "S-XL"}</span>
          </div>
          ${discounted ? `<div class="discount-badge">-${discount}%</div>` : ""}
          <div class="product-image" data-card-image style="background-image: linear-gradient(145deg, rgba(255, 46, 154, 0.18), transparent), url('${productMainImage(product)}')"></div>
          <div class="product-gallery" aria-label="Produktansichten">
            ${productImages(product)
              .map(
                (image, imageIndex) => `
                  <button class="${imageIndex === 0 ? "is-active" : ""}" type="button" data-gallery-image="${image}" aria-label="Ansicht ${imageIndex + 1}">
                    <span style="background-image: url('${image}')"></span>
                  </button>
                `
              )
              .join("")}
          </div>
          <div class="product-info">
            <div>
              <p class="product-type">${product.collection}</p>
              <h3>${product.name}</h3>
              <p>${product.description}</p>
            </div>
            <span class="price-stack">
              <strong>${money(salePrice(product))}</strong>
              ${discounted ? `<del>${money(product.price)}</del>` : ""}
            </span>
          </div>
          <div class="size-row" aria-label="Größe wählen">
            ${product.sizes
              .map(
                (size, sizeIndex) => `
                  <label>
                    <input type="radio" name="size-${product.id}" value="${size}" ${sizeIndex === 0 ? "checked" : ""} />
                    <span>${size}</span>
                  </label>
                `
              )
              .join("")}
          </div>
          <div class="product-code">${settings.globalCode ? `CODE: ${settings.globalCode}` : "NO CODE ACTIVE"}</div>
          <button type="button" data-add-cart>In den Warenkorb</button>
        </article>
      `;
    })
    .join("");

  observeReveals();
};

const renderCollectionSwitcher = () => {
  const collections = ["Sale", ...new Set(products.map((product) => product.collection).filter(Boolean).sort())];
  collectionSwitcher.innerHTML = collections
    .map(
      (collection) => `
        <button class="${selectedCollection === collection ? "is-active" : ""}" type="button" data-switch-collection="${collection}">
          ${collection}
        </button>
      `
    )
    .join("");
};

const renderCart = () => {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = itemCount;
  cartCountMobile.textContent = itemCount;
  cartTotal.textContent = money(total);

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Dein Warenkorb ist noch leer.</p>';
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <article class="cart-item">
          <div class="cart-thumb" style="background-image: url('${item.image}')"></div>
          <div>
            <h3>${item.name}</h3>
            <p>Größe: ${item.size} / ${money(item.price)}</p>
            <div class="qty-controls" aria-label="Menge ändern">
              <button type="button" data-cart-decrease="${item.key}">-</button>
              <span>${item.quantity}</span>
              <button type="button" data-cart-increase="${item.key}">+</button>
            </div>
          </div>
          <button class="remove-item" type="button" data-cart-remove="${item.key}">Entfernen</button>
        </article>
      `
    )
    .join("");
};

const addToCart = (productId, size) => {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const key = `${productId}-${size}`;
  const existingItem = cart.find((item) => item.key === key);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      price: salePrice(product),
      image: productMainImage(product),
      size,
      quantity: 1,
    });
  }

  renderCart();
  openCart();
};

const openCart = () => {
  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  cartDrawer.classList.add("is-open");
  cartBackdrop.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
};

const closeCart = () => {
  cartDrawer.classList.remove("is-open");
  cartBackdrop.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
};

const setAdminMode = (unlocked) => {
  adminUnlocked = unlocked;
  adminLogin.hidden = unlocked;
  adminContent.hidden = !unlocked;
  if (unlocked) {
    renderAdminList();
    applySettings();
  }
};

const openAdmin = () => {
  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  setAdminMode(adminUnlocked);
  adminPanel.classList.add("is-open");
  adminBackdrop.classList.add("is-open");
  adminPanel.setAttribute("aria-hidden", "false");
};

const closeAdmin = () => {
  adminPanel.classList.remove("is-open");
  adminBackdrop.classList.remove("is-open");
  adminPanel.setAttribute("aria-hidden", "true");
};

const resetAdminForm = () => {
  adminForm.reset();
  adminForm.elements.id.value = "";
  adminForm.elements.collection.value = selectedCollection && selectedCollection !== "Sale" ? selectedCollection : "";
  adminForm.elements.discount.value = 0;
  adminForm.elements.sale.checked = false;
  adminSubmit.textContent = "Artikel speichern";
};

const renderAdminList = () => {
  adminList.innerHTML = products
    .map(
      (product) => `
        <article class="admin-product">
          <div class="admin-product-thumb" style="background-image: url('${productMainImage(product)}')"></div>
          <div>
            <h3>${product.name}</h3>
            <p>${product.collection} / ${money(product.price)} / Rabatt ${product.discount || 0}% ${product.sale ? "/ Sale" : ""}</p>
          </div>
          <div class="admin-actions">
            <button type="button" data-admin-edit="${product.id}">Bearbeiten</button>
            <button type="button" data-admin-sale="${product.id}">${product.sale ? "Sale aus" : "Sale an"}</button>
            <button type="button" data-admin-delete="${product.id}">Löschen</button>
          </div>
        </article>
      `
    )
    .join("");
};

const selectCollection = (collection) => {
  selectedCollection = collection;
  document.querySelectorAll("[data-collection-card]").forEach((card) => {
    card.classList.toggle("is-active", card.dataset.collectionCard === collection);
  });
  renderCollectionSwitcher();
  renderProducts();
};

const updateLaunchMode = () => {
  window.clearInterval(launchInterval);
  const target = new Date(settings.launchAt).getTime();
  const shouldShow = settings.launchEnabled && Number.isFinite(target) && target > Date.now();

  launchOverlay.hidden = !shouldShow;
  document.body.classList.toggle("is-launch-locked", shouldShow);
  launchText.textContent = settings.launchText || "Release";

  if (!shouldShow) return;

  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    launchTimer.querySelector("[data-days]").textContent = String(days).padStart(2, "0");
    launchTimer.querySelector("[data-hours]").textContent = String(hours).padStart(2, "0");
    launchTimer.querySelector("[data-minutes]").textContent = String(minutes).padStart(2, "0");
    launchTimer.querySelector("[data-seconds]").textContent = String(seconds).padStart(2, "0");
    if (diff <= 0) {
      settings.launchEnabled = false;
      saveState();
      updateLaunchMode();
    }
  };

  tick();
  launchInterval = window.setInterval(tick, 1000);
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll("[data-cart-open]").forEach((button) => button.addEventListener("click", openCart));
document.querySelector("[data-cart-close]").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);
document.querySelector("[data-admin-open]").addEventListener("click", openAdmin);
document.querySelector("[data-admin-close]").addEventListener("click", closeAdmin);
adminBackdrop.addEventListener("click", closeAdmin);

document.querySelectorAll("[data-collection-link], [data-collection-card]").forEach((element) => {
  element.addEventListener("click", (event) => {
    const collection = event.currentTarget.dataset.collectionLink || event.currentTarget.dataset.collectionCard;
    if (!collection) return;
    selectCollection(collection);
  });
});

collectionSwitcher.addEventListener("click", (event) => {
  const button = event.target.closest("[data-switch-collection]");
  if (!button) return;
  selectCollection(button.dataset.switchCollection);
});

productGrid.addEventListener("click", (event) => {
  const galleryButton = event.target.closest("[data-gallery-image]");
  if (galleryButton) {
    const card = galleryButton.closest("[data-product-id]");
    const image = card.querySelector("[data-card-image]");
    image.style.backgroundImage = `linear-gradient(145deg, rgba(255, 46, 154, 0.18), transparent), url('${galleryButton.dataset.galleryImage}')`;
    card.querySelectorAll("[data-gallery-image]").forEach((button) => button.classList.remove("is-active"));
    galleryButton.classList.add("is-active");
    return;
  }

  const addButton = event.target.closest("[data-add-cart]");
  if (!addButton) return;
  const card = addButton.closest("[data-product-id]");
  const selectedSize = card.querySelector("input[type='radio']:checked").value;
  addToCart(card.dataset.productId, selectedSize);
  addButton.textContent = "Hinzugefügt";
  window.setTimeout(() => {
    addButton.textContent = "In den Warenkorb";
  }, 1000);
});

cartItems.addEventListener("click", (event) => {
  const increaseKey = event.target.dataset.cartIncrease;
  const decreaseKey = event.target.dataset.cartDecrease;
  const removeKey = event.target.dataset.cartRemove;

  if (increaseKey) cart.find((item) => item.key === increaseKey).quantity += 1;
  if (decreaseKey) {
    const item = cart.find((cartItem) => cartItem.key === decreaseKey);
    item.quantity -= 1;
    if (item.quantity <= 0) cart = cart.filter((cartItem) => cartItem.key !== decreaseKey);
  }
  if (removeKey) cart = cart.filter((item) => item.key !== removeKey);
  renderCart();
});

document.querySelector("[data-checkout]").addEventListener("click", () => {
  if (cart.length === 0) {
    checkoutNote.textContent = "Bitte lege zuerst einen Artikel in den Warenkorb.";
    return;
  }
  checkoutNote.textContent = `Demo-Bestellung vorbereitet mit ${paymentMethod.value}. Keine echte Zahlung ausgelöst.`;
});

adminLogin.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(adminLogin);
  if (form.get("username") === ADMIN_USER && form.get("password") === ADMIN_PASS) {
    loginNote.textContent = "Adminmodus aktiv.";
    adminLogin.reset();
    setAdminMode(true);
  } else {
    loginNote.textContent = "Login falsch. Prüfe Benutzername und Passwort.";
  }
});

settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(settingsForm);
  settings = {
    ticker: form
      .get("ticker")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
    globalCode: form.get("globalCode").trim(),
    globalDiscount: Number(form.get("globalDiscount") || 0),
    launchEnabled: form.get("launchEnabled") === "on",
    launchText: form.get("launchText").trim() || "Release",
    launchAt: form.get("launchAt"),
  };
  saveState();
  applySettings();
  renderProducts();
  renderCart();
});

adminForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(adminForm);
  const id = form.get("id") || `product-${Date.now()}`;
  const product = {
    id,
    name: form.get("name").trim(),
    description: form.get("description").trim(),
    collection: form.get("collection").trim(),
    price: Number(form.get("price")),
    discount: Number(form.get("discount") || 0),
    sale: form.get("sale") === "on",
    image: form.get("image").trim(),
    images: [form.get("image").trim()],
    sizes: form
      .get("sizes")
      .split(",")
      .map((size) => size.trim())
      .filter(Boolean),
  };

  products = products.some((item) => item.id === id)
    ? products.map((item) => (item.id === id ? product : item))
    : [...products, product];

  saveState();
  selectCollection(product.collection);
  renderAdminList();
  resetAdminForm();
});

adminList.addEventListener("click", (event) => {
  const productId = event.target.dataset.adminEdit;
  const deleteId = event.target.dataset.adminDelete;
  const saleId = event.target.dataset.adminSale;

  if (saleId) {
    products = products.map((item) => (item.id === saleId ? { ...item, sale: !item.sale } : item));
    saveState();
    renderProducts();
    renderAdminList();
    return;
  }

  if (deleteId) {
    products = products.filter((item) => item.id !== deleteId);
    cart = cart.filter((item) => item.id !== deleteId);
    saveState();
    renderCollectionSwitcher();
    renderProducts();
    renderCart();
    renderAdminList();
    resetAdminForm();
    return;
  }

  if (!productId) return;
  const product = products.find((item) => item.id === productId);
  adminForm.elements.id.value = product.id;
  adminForm.elements.name.value = product.name;
  adminForm.elements.description.value = product.description;
  adminForm.elements.collection.value = product.collection;
  adminForm.elements.price.value = product.price;
  adminForm.elements.discount.value = product.discount || 0;
  adminForm.elements.sale.checked = Boolean(product.sale);
  adminForm.elements.image.value = productMainImage(product);
  adminForm.elements.sizes.value = product.sizes.join(", ");
  adminSubmit.textContent = "Änderungen speichern";
});

document.querySelector("[data-admin-reset]").addEventListener("click", resetAdminForm);
document.querySelector("[data-admin-logout]").addEventListener("click", () => setAdminMode(false));

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "a") openAdmin();
});

document.querySelector(".newsletter form").addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.textContent = "Joined";
  event.currentTarget.reset();
});

applySettings();
renderCollectionSwitcher();
renderProducts();
renderCart();
observeReveals();
