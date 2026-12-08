// ==========================================================
// 1. PRODUCT DATA (4 Summer Apparel + 4 Winter Apparel)
// ==========================================================
const products = [
  {
    id: 1,
    name: "Amalfi Linen Resort Shirt",
    season: "summer",
    price: 68.00,
    sizes: ["S", "M", "L", "XL"],
    description: "Breathable 100% linen shirt with a relaxed camp collar.",
    image: "assets/summer-linen-shirt.jpg"
  },
  {
    id: 2,
    name: "Riviera Pleated Chino Shorts",
    season: "summer",
    price: 54.00,
    sizes: ["S", "M", "L", "XL"],
    description: "Lightweight organic cotton shorts for warm weather.",
    image: "assets/summer-chino-shorts.jpg"
  },
  {
    id: 3,
    name: "Capri Silk-Blend Midi Sundress",
    season: "summer",
    price: 96.00,
    sizes: ["XS", "S", "M", "L"],
    description: "Soft flowing sundress in a sunlit terracotta shade.",
    image: "assets/summer-midi-sundress.jpg"
  },
  {
    id: 4,
    name: "Solana Crochet Knit Polo",
    season: "summer",
    price: 62.00,
    sizes: ["S", "M", "L", "XL"],
    description: "Open-weave cotton knit polo built for summer airflow.",
    image: "assets/summer-crochet-polo.jpg"
  },
  {
    id: 5,
    name: "Nordic Merino Cable Sweater",
    season: "winter",
    price: 118.00,
    sizes: ["S", "M", "L", "XL"],
    description: "Heavyweight 100% merino wool fisherman cable knit.",
    image: "assets/winter-cable-sweater.jpg"
  },
  {
    id: 6,
    name: "Aspen Down Puffer Parka",
    season: "winter",
    price: 195.00,
    sizes: ["S", "M", "L", "XL"],
    description: "Insulated water-repellent winter parka with warm hood.",
    image: "assets/winter-puffer-parka.svg"
  },
  {
    id: 7,
    name: "Belgravia Wool Overcoat",
    season: "winter",
    price: 240.00,
    sizes: ["XS", "S", "M", "L"],
    description: "Classic double-breasted camel wool coat with satin lining.",
    image: "assets/winter-wool-overcoat.jpg"
  },
  {
    id: 8,
    name: "Oslo Cashmere Turtleneck",
    season: "winter",
    price: 132.00,
    sizes: ["S", "M", "L", "XL"],
    description: "Soft ribbed cashmere turtleneck for cold winter days.",
    image: "assets/winter-cashmere-turtleneck.svg"
  }
];

// ==========================================================
// 2. STATE VARIABLES
// ==========================================================
let currentFilter = "all"; // 'all', 'summer', or 'winter'
let cart = [];             // Stores { id, name, season, price, size, qty }
let activePromo = "";      // 'SAVE10', 'FLAT20', or ''

// ==========================================================
// 3. HELPER FUNCTIONS
// ==========================================================
function roundMoney(amount) {
  return Math.round(amount * 100) / 100;
}

function formatPrice(amount) {
  return "$" + roundMoney(amount).toFixed(2);
}

// Safely escape user text before inserting into HTML
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ==========================================================
// 4. DISPLAY CLOTHING CATALOG
// ==========================================================
function filterProducts(season, clickedBtn) {
  currentFilter = season;

  const allBtns = document.querySelectorAll(".filter-btn");
  allBtns.forEach((btn) => btn.classList.remove("active"));
  if (clickedBtn) clickedBtn.classList.add("active");

  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const filtered = products.filter(
    (item) => currentFilter === "all" || item.season === currentFilter
  );

  let summerUnitsInCart = 0;
  for (const item of cart) {
    if (item.season === "summer") summerUnitsInCart += item.qty;
  }
  const summerOfferActive = summerUnitsInCart >= 2;

  let html = "";
  for (const product of filtered) {
    const sizeOptions = product.sizes
      .map((sz) => `<option value="${sz}">${sz}</option>`)
      .join("");

    let priceHtml = `<div class="price-line">${formatPrice(product.price)}</div>`;
    let offerNote = `<div class="offer-note">Buy 2+ Summer items for 20% OFF</div>`;

    if (product.season === "winter") {
      const winterSale = roundMoney(product.price * 0.85);
      priceHtml = `
        <div class="price-line">
          ${formatPrice(winterSale)}
          <span class="old-price">${formatPrice(product.price)}</span>
        </div>`;
      offerNote = `<div class="offer-note">Winter Seasonal Offer: 15% OFF</div>`;
    } else if (summerOfferActive) {
      const summerSale = roundMoney(product.price * 0.80);
      priceHtml = `
        <div class="price-line">
          ${formatPrice(summerSale)}
          <span class="old-price">${formatPrice(product.price)}</span>
        </div>`;
      offerNote = `<div class="offer-note">Summer Bundle Unlocked: 20% OFF</div>`;
    }

    html += `
      <div class="product-card">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" />
        <div class="product-info">
          <span class="season-tag ${product.season}">${product.season}</span>
          <h3>${escapeHtml(product.name)}</h3>
          <p class="product-desc">${escapeHtml(product.description)}</p>
          ${priceHtml}
          ${offerNote}

          <div class="form-controls">
            <div>
              <label for="size-${product.id}">Size</label>
              <select id="size-${product.id}">${sizeOptions}</select>
            </div>
            <div>
              <label for="qty-${product.id}">Qty</label>
              <input id="qty-${product.id}" type="number" min="1" max="20" value="1" />
            </div>
          </div>

          <button type="button" class="btn-primary" onclick="addToCart(${product.id})">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  }

  grid.innerHTML = html;
}

// ==========================================================
// 5. CART ACTIONS (Add, Update Quantity, Remove, Clear)
// ==========================================================
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const size = document.getElementById(`size-${productId}`).value;
  const qtyInput = document.getElementById(`qty-${productId}`);
  const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);

  const existingItem = cart.find((item) => item.id === productId && item.size === size);
  if (existingItem) {
    existingItem.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      season: product.season,
      price: product.price,
      size: size,
      qty: qty
    });
  }

  qtyInput.value = 1;
  updateCart();
}

function changeQty(index, change) {
  if (!cart[index]) return;
  cart[index].qty += change;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function clearCart() {
  cart = [];
  activePromo = "";
  document.getElementById("promoInput").value = "";
  document.getElementById("promoMessage").textContent = "";
  updateCart();
}

// ==========================================================
// 6. PROMO CODE CONTROLS
// ==========================================================
function applyPromo() {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  const msgEl = document.getElementById("promoMessage");

  if (code === "SAVE10" || code === "FLAT20") {
    activePromo = code;
    msgEl.style.color = "#15803d";
    msgEl.textContent = `Promo code ${code} selected.`;
  } else if (code === "") {
    activePromo = "";
    msgEl.textContent = "";
  } else {
    activePromo = "";
    msgEl.style.color = "#b91c1c";
    msgEl.textContent = "Invalid code. Use SAVE10 or FLAT20.";
  }

  updateCart();
}

function removePromo() {
  activePromo = "";
  document.getElementById("promoInput").value = "";
  document.getElementById("promoMessage").textContent = "";
  updateCart();
}

// ==========================================================
// 7. REAL-TIME OFFER & CHECKOUT CALCULATION ENGINE
// ==========================================================
function calculateOffersAndTotals() {
  let totalItems = 0;
  let summerUnits = 0;
  let winterUnits = 0;

  for (const item of cart) {
    totalItems += item.qty;
    if (item.season === "summer") summerUnits += item.qty;
    if (item.season === "winter") winterUnits += item.qty;
  }

  const summerOfferActive = summerUnits >= 2;
  const mixBundleActive = summerUnits >= 1 && winterUnits >= 1;

  let originalSubtotal = 0;
  let winterDiscount = 0;
  let summerDiscount = 0;

  const calculatedItems = cart.map((item) => {
    const lineOriginal = roundMoney(item.price * item.qty);
    originalSubtotal = roundMoney(originalSubtotal + lineOriginal);

    let discountAmount = 0;
    let discountLabel = "None";

    if (item.season === "winter") {
      discountAmount = roundMoney(lineOriginal * 0.15);
      discountLabel = "Winter 15% OFF";
      winterDiscount = roundMoney(winterDiscount + discountAmount);
    } else if (item.season === "summer" && summerOfferActive) {
      discountAmount = roundMoney(lineOriginal * 0.20);
      discountLabel = "Summer Bundle 20% OFF";
      summerDiscount = roundMoney(summerDiscount + discountAmount);
    }

    const lineUpdated = roundMoney(lineOriginal - discountAmount);

    return {
      ...item,
      lineOriginal,
      discountAmount,
      discountLabel,
      lineUpdated
    };
  });

  const subtotalAfterItemOffers = roundMoney(
    originalSubtotal - winterDiscount - summerDiscount
  );

  let mixBundleDiscount = 0;
  if (mixBundleActive) {
    mixBundleDiscount = Math.min(15.00, subtotalAfterItemOffers);
  }

  const subtotalBeforePromo = roundMoney(subtotalAfterItemOffers - mixBundleDiscount);

  let promoDiscount = 0;
  let promoStatusText = "";
  if (activePromo === "SAVE10" && totalItems > 0) {
    promoDiscount = roundMoney(subtotalBeforePromo * 0.10);
    promoStatusText = `SAVE10 applied: 10% off (-${formatPrice(promoDiscount)})`;
  } else if (activePromo === "FLAT20" && totalItems > 0) {
    if (subtotalBeforePromo >= 150) {
      promoDiscount = 20.00;
      promoStatusText = "FLAT20 applied: -$20.00 off $150+ order";
    } else {
      const needed = roundMoney(150 - subtotalBeforePromo);
      promoStatusText = `FLAT20 needs $150.00 subtotal (add ${formatPrice(needed)} more)`;
    }
  }

  const netSubtotal = roundMoney(Math.max(0, subtotalBeforePromo - promoDiscount));

  const shippingRadio = document.querySelector('input[name="shipping"]:checked');
  const selectedShipping = shippingRadio ? shippingRadio.value : "standard";
  let shippingCost = 0;
  let shippingSaved = 0;
  let shippingLabel = "Standard";

  if (totalItems > 0) {
    if (selectedShipping === "express") {
      shippingCost = 20.00;
      shippingLabel = "Express";
    } else {
      if (netSubtotal >= 120) {
        shippingCost = 0;
        shippingSaved = 10.00;
        shippingLabel = "Standard - Free $120+";
      } else {
        shippingCost = 10.00;
        shippingLabel = "Standard";
      }
    }
  }

  const taxAmount = totalItems > 0 ? roundMoney(netSubtotal * 0.08) : 0;
  const finalPayable = roundMoney(netSubtotal + shippingCost + taxAmount);
  const totalSavings = roundMoney(
    winterDiscount + summerDiscount + mixBundleDiscount + promoDiscount + shippingSaved
  );

  return {
    totalItems,
    summerUnits,
    winterUnits,
    summerOfferActive,
    mixBundleActive,
    calculatedItems,
    originalSubtotal,
    winterDiscount,
    summerDiscount,
    mixBundleDiscount,
    promoDiscount,
    promoStatusText,
    netSubtotal,
    shippingCost,
    shippingSaved,
    shippingLabel,
    taxAmount,
    totalSavings,
    finalPayable
  };
}

// ==========================================================
// 8. UPDATE CART UI, OFFER STATUS & CHECKOUT SUMMARY
// ==========================================================
function updateCart() {
  const data = calculateOffersAndTotals();

  renderProducts();

  document.getElementById("headerCount").textContent = data.totalItems;
  document.getElementById("headerTotal").textContent = formatPrice(data.finalPayable);

  const cartContainer = document.getElementById("cartItems");
  if (data.calculatedItems.length === 0) {
    cartContainer.innerHTML =
      `<p class="empty-msg">Your cart is empty. Select a size and quantity above to add items.</p>`;
  } else {
    let rows = "";
    data.calculatedItems.forEach((item, index) => {
      rows += `
        <tr>
          <td>
            <strong>${escapeHtml(item.name)}</strong><br />
            <small>${item.season.toUpperCase()} · ${formatPrice(item.price)} each</small>
          </td>
          <td>${escapeHtml(item.size)}</td>
          <td>
            <div class="qty-box">
              <button type="button" onclick="changeQty(${index}, -1)">-</button>
              <span>${item.qty}</span>
              <button type="button" onclick="changeQty(${index}, 1)">+</button>
            </div>
          </td>
          <td>${formatPrice(item.lineOriginal)}</td>
          <td class="discount-text">
            -${formatPrice(item.discountAmount)}<br />
            <small>${item.discountLabel}</small>
          </td>
          <td><strong>${formatPrice(item.lineUpdated)}</strong></td>
          <td>
            <button type="button" class="btn-small btn-danger" onclick="removeItem(${index})">Remove</button>
          </td>
        </tr>
      `;
    });

    cartContainer.innerHTML = `
      <table class="cart-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Size</th>
            <th>Qty</th>
            <th>Original</th>
            <th>Discount</th>
            <th>Updated Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }

  const statusList = document.getElementById("offerStatusList");
  if (data.totalItems === 0) {
    statusList.innerHTML = `<li>Add items to see active offers evaluated in real time.</li>`;
  } else {
    statusList.innerHTML = `
      <li><strong>Winter Seasonal (15% OFF):</strong> ${
        data.winterUnits > 0
          ? `Applied to ${data.winterUnits} Winter item(s) (-${formatPrice(data.winterDiscount)})`
          : "Add any Winter item to get 15% off."
      }</li>
      <li><strong>Summer Bundle (20% OFF 2+):</strong> ${
        data.summerOfferActive
          ? `Unlocked on ${data.summerUnits} Summer item(s) (-${formatPrice(data.summerDiscount)})`
          : `Currently ${data.summerUnits}/2 Summer items. Add ${2 - data.summerUnits} more for 20% off.`
      }</li>
      <li><strong>All-Season Mix Bundle (-$15.00):</strong> ${
        data.mixBundleActive
          ? "Unlocked! (-$15.00 applied)"
          : "Include at least 1 Summer and 1 Winter item to save $15.00."
      }</li>
      <li><strong>Free Standard Shipping ($120+):</strong> ${
        data.netSubtotal >= 120
          ? "Unlocked! Standard shipping is FREE."
          : `Add ${formatPrice(120 - data.netSubtotal)} more in net merchandise for free standard shipping.`
      }</li>
    `;
  }

  const msgEl = document.getElementById("promoMessage");
  if (activePromo) {
    msgEl.style.color = data.promoDiscount > 0 ? "#15803d" : "#b45309";
    msgEl.textContent = data.promoStatusText || `Promo ${activePromo} ready.`;
  }

  document.getElementById("sumOriginal").textContent = formatPrice(data.originalSubtotal);
  document.getElementById("sumWinterDisc").textContent = "-" + formatPrice(data.winterDiscount);
  document.getElementById("sumSummerDisc").textContent = "-" + formatPrice(data.summerDiscount);
  document.getElementById("sumMixDisc").textContent = "-" + formatPrice(data.mixBundleDiscount);
  document.getElementById("sumPromoLabel").textContent = activePromo || "None";
  document.getElementById("sumPromoDisc").textContent = "-" + formatPrice(data.promoDiscount);
  document.getElementById("sumNetSubtotal").textContent = formatPrice(data.netSubtotal);
  document.getElementById("sumShipLabel").textContent = data.shippingLabel;
  document.getElementById("sumShipping").textContent = formatPrice(data.shippingCost);
  document.getElementById("sumTax").textContent = formatPrice(data.taxAmount);
  document.getElementById("sumSavings").textContent = "-" + formatPrice(data.totalSavings);
  document.getElementById("sumFinal").textContent = formatPrice(data.finalPayable);

  document.getElementById("checkoutBtn").disabled = data.totalItems === 0;
}

// ==========================================================
// 9. CHECKOUT & INVOICE GENERATION
// ==========================================================
function generateInvoice(event) {
  event.preventDefault();
  const data = calculateOffersAndTotals();
  if (data.totalItems === 0) return;

  const custName = document.getElementById("custName").value.trim();
  const custEmail = document.getElementById("custEmail").value.trim();
  const custAddress = document.getElementById("custAddress").value.trim();
  const custPayment = document.getElementById("custPayment").value;

  const invoiceNo = "INV-" + Math.floor(100000 + Math.random() * 900000);
  const dateStr = new Date().toLocaleString();

  let itemRows = "";
  data.calculatedItems.forEach((item, i) => {
    itemRows += `
      <tr>
        <td>${i + 1}</td>
        <td>${escapeHtml(item.name)} (${item.season.toUpperCase()})</td>
        <td>${escapeHtml(item.size)}</td>
        <td class="num">${item.qty}</td>
        <td class="num">${formatPrice(item.price)}</td>
        <td class="num">${formatPrice(item.lineOriginal)}</td>
        <td class="num">-${formatPrice(item.discountAmount)}</td>
        <td class="num"><strong>${formatPrice(item.lineUpdated)}</strong></td>
      </tr>
    `;
  });

  const invoiceHtml = `
    <div class="invoice-top">
      <div>
        <h2>SOLSTICE WEAR — TAX INVOICE</h2>
        <p>Summer &amp; Winter Apparel Store<br />support@solsticewear.example</p>
      </div>
      <div class="invoice-meta">
        <strong>Invoice #:</strong> ${invoiceNo}<br />
        <strong>Date:</strong> ${escapeHtml(dateStr)}<br />
        <strong>Payment:</strong> ${escapeHtml(custPayment)}
      </div>
    </div>

    <div class="invoice-customer">
      <strong>Billed &amp; Shipped To:</strong><br />
      ${escapeHtml(custName)}<br />
      ${escapeHtml(custEmail)}<br />
      ${escapeHtml(custAddress)}
    </div>

    <table class="invoice-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Product</th>
          <th>Size</th>
          <th class="num">Qty</th>
          <th class="num">Unit Price</th>
          <th class="num">Original</th>
          <th class="num">Discount</th>
          <th class="num">Net Total</th>
        </tr>
      </thead>
      <tbody>${itemRows}</tbody>
    </table>

    <table class="summary-table invoice-totals">
      <tbody>
        <tr><td>Original Price Subtotal</td><td>${formatPrice(data.originalSubtotal)}</td></tr>
        <tr class="discount-row"><td>Winter Seasonal Discount (15%)</td><td>-${formatPrice(data.winterDiscount)}</td></tr>
        <tr class="discount-row"><td>Summer Bundle Discount (20%)</td><td>-${formatPrice(data.summerDiscount)}</td></tr>
        <tr class="discount-row"><td>All-Season Mix Bundle</td><td>-${formatPrice(data.mixBundleDiscount)}</td></tr>
        <tr class="discount-row"><td>Promo Code (${activePromo || "None"})</td><td>-${formatPrice(data.promoDiscount)}</td></tr>
        <tr class="subtotal-row"><td>Discounted Merchandise Subtotal</td><td>${formatPrice(data.netSubtotal)}</td></tr>
        <tr><td>Shipping (${escapeHtml(data.shippingLabel)})</td><td>${formatPrice(data.shippingCost)}</td></tr>
        <tr><td>Sales Tax (8%)</td><td>${formatPrice(data.taxAmount)}</td></tr>
        <tr class="savings-row"><td>Total Customer Savings</td><td>-${formatPrice(data.totalSavings)}</td></tr>
        <tr class="final-row"><td>Final Payable Amount</td><td>${formatPrice(data.finalPayable)}</td></tr>
      </tbody>
    </table>
  `;

  document.getElementById("invoiceContent").innerHTML = invoiceHtml;
  const invoiceSection = document.getElementById("invoiceSection");
  invoiceSection.classList.remove("hidden");
  invoiceSection.scrollIntoView({ behavior: "smooth" });
}

function startNewOrder() {
  clearCart();
  document.getElementById("checkoutForm").reset();
  document.getElementById("invoiceSection").classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================================
// 10. INITIALIZE STOREFRONT ON PAGE LOAD
// ==========================================================
renderProducts();
updateCart();
