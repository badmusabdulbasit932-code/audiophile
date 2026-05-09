
// ===============================
// PRODUCT DATA
// ===============================


const products = {
  "xx99-mk2": {
    new: true,
    name: "XX99 Mark II Headphones",
    price: "$ 2,999.00",
    desc: "The new XX99 Mark II headphones is the pinnacle of pristine audio. It redefines your premium headphone experience by reproducing the balanced depth and precision of studio-quality sound.",

    features: [
      "Featuring a genuine leather head strap and premium earcups, these headphones deliver superior comfort.",
      "The advanced Active Noise Cancellation allows you to experience your audio world on your terms."
    ],

    box: [
      { qty: 1, item: "Headphone Unit" },
      { qty: 2, item: "Replacement Earcups" },
      { qty: 1, item: "User Manual" },
      { qty: 1, item: "3.5mm Audio Cable" },
      { qty: 1, item: "Travel Bag" }
    ],

    image: "images/headphone_files/head1.png",

    gallery: [
      "images/headphone_files/gallery-xx99-mk2-top-left.webp",
      "images/headphone_files/gallery-xx99-mk2-bottom-left.webp",
      "images/headphone_files/gallery-xx99-mk2-right.webp"
    ],

    related: [
      { id: "xx99-mk1", name: "XX99 MARK I", img: "images/headphone_files/headphone.png" },
      { id: "xx59", name: "XX59", img: "images/headphone_files/product-xx59-headphones.webp" },
      { id: "zx9", name: "ZX9 SPEAKER", img: "images/headphone_files/speaker.png" }
    ]
  },
  
  "xx99-mk1": {
    new: true,
    name: "XX99 Mark I Headphones",
    price: "$ 1,750.00",
    desc: "As the gold standard for headphones, the classic XX99 Mark I offers detailed and accurate audio reproduction for audiophiles, mixing engineers, and music aficionados alike in studios and on the go.",

    features: [
      "Featuring a genuine leather head strap and premium earcups, these headphones deAs the headphones all others are measured against, the XX99 Mark I demonstrates over five decades of audio expertise, redefining the critical listening experience. This pair of closed-back headphones are made of industrial, aerospace-grade materials to emphasize durability at a relatively light weight of 11 oz.",
      "From the handcrafted microfiber ear cushions to the robust metal headband with inner damping element, the components work together to deliver comfort and uncompromising sound. Its closed-back design delivers up to 27 dB of passive noise cancellation, reducing resonance by reflecting sound to a dedicated absorber. For connectivity, a specially tuned cable is included with a balanced gold connector."
    ],

    box: [
      { qty: 1, item: "Headphone Unit" },
      { qty: 2, item: "Replacement Earcups" },
      { qty: 1, item: "User Manual" },
      { qty: 1, item: "3.5mm 5m Audio Cable" }
    ],

    image: "images/headphone_files/headphone.png",

    gallery: [
      "images/headphone_files/gallery-xx99-top-left.webp",
      "images/headphone_files/gallery-xx99-bottom-left.webp",
      "images/headphone_files/gallery-xx99-right.webp"
    ],

    related: [
      { id: "xx99-mk2", name: "XX99 MARK I", img: "images/headphone_files/head1.png" },
      { id: "xx59", name: "XX59", img: "images/headphone_files/product-xx59-headphones.webp" },
      { id: "zx9", name: "ZX9 SPEAKER", img: "images/headphone_files/speaker.png" }
    ]
  },

  "yx1": {
    new: true,
    name: "YX1 WIRELESS EARPHONES",
    price: "$ 599.00",
    desc: "Tailor your listening experience with bespoke dynamic drivers from the new YX1 Wireless Earphones. Enjoy incredible high-fidelity sound even in noisy environments with its active noise cancellation feature.",

    features: [
      "Featuring a genuine leather head strap and premium earcups, these headphones deAs the headphones all others are measured against, the XX99 Mark I demonstrates over five decades of audio expertise, redefining the critical listening experience. This pair of closed-back headphones are made of industrial, aerospace-grade materials to emphasize durability at a relatively light weight of 11 oz.",
      "From the handcrafted microfiber ear cushions to the robust metal headband with inner damping element, the components work together to deliver comfort and uncompromising sound. Its closed-back design delivers up to 27 dB of passive noise cancellation, reducing resonance by reflecting sound to a dedicated absorber. For connectivity, a specially tuned cable is included with a balanced gold connector."
    ],

    box: [
      { qty: 2, item: "Headphone Unit" },
      { qty: 6, item: "Replacement Earcups" },
      { qty: 1, item: "User Manual" },
      { qty: 1, item: "USB-C Charging Cable" },
      { qty: 1, item: "Travel Pouch" }
    ],

    image: "images/headphone_files/earphone.png",

    gallery: [
      "images/headphone_files/gallery-yx1-top-left.webp",
      "images/headphone_files/gallery-yx1-bottom-left.webp",
      "images/headphone_files/gallery-yx1-right.webp"
    ],

    related: [
      { id: "xx99-mk1", name: "XX99 MARK I", img: "images/headphone_files/headphone.png" },
      { id: "xx59", name: "XX59", img: "images/headphone_files/product-xx59-headphones.webp" },
      { id: "zx9", name: "ZX9 SPEAKER", img: "images/headphone_files/speaker.png" }
    ]
  },

  "xx59": {
    new: false,
    name: "XX59 Headphones",
    price: "$ 899.00",
    desc: "Enjoy your audio almost anywhere and customize it to your specific tastes with the XX59 headphones. The stylish yet durable versatile wireless headset is a brilliant companion at home or on the move.",

    features: [
      "These headphones have been created from durable, high-quality materials tough enough to take anywhere. Its compact folding design fuses comfort and minimalist style making it perfect for travel. Flawless transmission is assured by the latest wireless technology engineered for audio synchronization with videos.",
      "More than a simple pair of headphones, this headset features a pair of built-in microphones for clear, hands-free calling when paired with a compatible smartphone. Controlling music and calls is also intuitive thanks to easy-access touch buttons on the earcups. Regardless of how you use the XX59 headphones, you can do so all day thanks to an impressive 30-hour battery life that can be rapidly recharged via USB-C."
    ],

    box: [
      { qty: 1, item: "Headphone Unit" },
      { qty: 2, item: "Replacement Earcups" },
      { qty: 1, item: "User Manual" },
      { qty: 1, item: "3.5mm 5m Audio Cable" }
    ],

    image: "images/headphone_files/product-xx59-headphones.webp",

    gallery: [
      "images/headphone_files/gallery-xx59-top-left.webp",
      "images/headphone_files/gallery-xx59-bottom-left.webp",
      "images/headphone_files/gallery-xx59-right.webp"
    ],

    related: [
      { id: "xx99-mk2", name: "XX99 MARK II", img: "images/headphone_files/head1.png" },
      { id: "xx99-mk1", name: "XX99 MARK I", img: "images/headphone_files/headphone.png" },
      { id: "zx9", name: "ZX9 SPEAKER", img: "images/headphone_files/speaker.png" }
    ]
  },

  "zx9": {
    new: false,
    name: "ZX9 Speaker",
    price: "$ 4,500.00",
    desc: "Upgrade your sound system with the all new ZX9 active speaker. It’s a bookshelf speaker system that offers truly wireless connectivity -- creating new possibilities for more pleasing and practical audio setups.",

    features: [
      "Connect via Bluetooth or nearly any wired source. This speaker features optical, digital coaxial, USB Type-B, stereo RCA, and stereo XLR inputs, allowing you to have up to five wired source devices connected for easy switching. Improved bluetooth technology offers near lossless audio quality at up to 328ft (100m).",
      "Discover clear, more natural sounding highs than the competition with ZX9’s signature planar diaphragm tweeter. Equally important is its powerful room-shaking bass courtesy of a 6.5” aluminum alloy bass unit. You’ll be able to enjoy equal sound quality whether in a large room or small den. Furthermore, you will experience new sensations from old songs since it can respond to even the subtle waveforms."
    ],

    box: [
      { qty: 2, item: "Speaker Unit" },
      { qty: 2, item: "Speaker Cloth Panel" },
      { qty: 1, item: "User Manual" },
      { qty: 1, item: "3.5mm 10m Audio Cable" },
      { qty: 1, item: "10m Optical Cable" }
    ],

    image: "images/headphone_files/speaker.png",

    gallery: [
      "images/headphone_files/gallery-zx9-top-left.webp",
      "images/headphone_files/gallery-zx9-bottom-left.webp",
      "images/headphone_files/gallery-zx9-right.webp"
    ],

    related: [
      { id: "zx7", name: "ZX7 SPEAKER", img: "images/headphone_files/product-zx7-speaker.webp" },
      { id: "xx99-mk2", name: "XX99 MARK II", img: "images/headphone_files/head1.png" },
      { id: "xx59", name: "XX59", img: "images/headphone_files/product-xx59-headphones.webp" }
    ]
  },

  "zx7": {
    new: false,
    name: "ZX7 Speaker",
    price: "$ 3,500.00",
    desc: "Stream high quality sound wirelessly with minimal to no loss. The ZX7 speaker uses high-end audiophile components that represents the top of the line powered speakers for home or studio use.",

    features: [
      "Reap the advantages of a flat diaphragm tweeter cone. This provides a fast response rate and excellent high frequencies that lower tiered bookshelf speakers cannot provide. The woofers are made from aluminum that produces a unique and clear sound. XLR inputs allow you to connect to a mixer for more advanced usage.",
      "The ZX7 speaker is the perfect blend of stylish design and high performance. It houses an encased MDF wooden enclosure which minimises acoustic resonance. Dual connectivity allows pairing through bluetooth or traditional optical and RCA input. Switch input sources and control volume at your finger tips with the included wireless remote. This versatile speaker is equipped to deliver an authentic listening experience."
    ],

    box: [
      { qty: 2, item: "Speaker Unit" },
      { qty: 2, item: "Speaker Cloth Panel" },
      { qty: 1, item: "User Manual" },
      { qty: 1, item: "3.5mm 7.5m Audio Cable" },
      { qty: 1, item: "7.5m Optical Cable" }
    ],

    image: "images/headphone_files/product-zx7-speaker.webp",

    gallery: [
      "images/headphone_files/gallery-zx7-top-left.webp",
      "images/headphone_files/gallery-zx7-bottom-left.webp",
      "images/headphone_files/gallery-zx7-right.webp"
    ],

    related: [
      { id: "zx9", name: "ZX9 SPEAKER", img: "images/headphone_files/speaker.png" },
      { id: "xx99-mk2", name: "XX99 MARK II", img: "images/headphone_files/head1.png" },
      { id: "xx59", name: "XX59", img: "images/headphone_files/product-xx59-headphones.webp" }
    ]
  }
};

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const product = products[productId];

// ===============================
// RENDER PRODUCT
// ===============================

if (product) {
  document.getElementById("product-name").textContent = product.name;
  document.getElementById("product-desc").textContent = product.desc;
  document.getElementById("product-price").textContent = product.price;
  document.getElementById("product-image").src = product.image;

  if (product.new) {
    document.getElementById("product-new").textContent = "NEW PRODUCT";
  }

  document.getElementById("feature-1").textContent = product.features[0] || "";
  document.getElementById("feature-2").textContent = product.features[1] || "";

  const box = document.getElementById("in-box");
  if (box) {
    box.innerHTML = "";
    product.box.forEach(i => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${i.qty}x</span> ${i.item}`;
      box.appendChild(li);
    });
  }

  if (product.gallery.length) {
    document.getElementById("gallery-1").src = product.gallery[0];
    document.getElementById("gallery-2").src = product.gallery[1];
    document.getElementById("gallery-3").src = product.gallery[2];
  }

  const related = document.getElementById("related");
  if (related) {
    related.innerHTML = "";
    product.related.forEach(i => {
      const div = document.createElement("div");
      div.innerHTML = `
        <img src="${i.img}">
        <h2>${i.name}</h2>
        <a href="product.html?id=${i.id}">
          <button>SEE PRODUCT</button>
        </a>
      `;
      related.appendChild(div);
    });
  }
}

// ===============================
// QUANTITY CONTROL
// ===============================

let quantity = 1;

const qtyDisplay = document.getElementById("qty");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");

if (plus && minus) {
  plus.onclick = () => {
    quantity++;
    qtyDisplay.textContent = quantity;
  };

  minus.onclick = () => {
    if (quantity > 1) {
      quantity--;
      qtyDisplay.textContent = quantity;
    }
  };
}

const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.getElementById("mobile-menu");

hamburger.onclick = function () {

  if (mobileMenu.style.display === "block") {

    mobileMenu.style.display = "none";

  } else {

    mobileMenu.style.display = "block";

  }

};

// ===============================
// ADD TO CART
// ===============================

const addBtn = document.getElementById("add-to-cart");

if (addBtn) {
  addBtn.onclick = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(i => i.id === productId);

    if (existing) {
      existing.qty += quantity;
    } else {
      cart.push({
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image,
        qty: quantity
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();
  };
}

// ===============================
// CART TOGGLE
// ===============================

const cartBtn = document.getElementById("cart-btn");
const cartUI = document.getElementById("cart");
const overlay = document.getElementById("cart-overlay");

if (cartBtn) {
  cartBtn.onclick = () => {
    const isOpen = cartUI.style.display === "block";

    cartUI.style.display = isOpen ? "none" : "block";
    overlay.style.display = isOpen ? "none" : "block";

    if (!isOpen) renderCart();
  };
}

if (overlay) {
  overlay.onclick = () => {
    cartUI.style.display = "none";
    overlay.style.display = "none";
  };
}

// ===============================
// RENDER CART
// ===============================

function renderCart() {
  const items = document.getElementById("cart-items");
  const countEl = document.getElementById("cart-count");
  const totalEl = document.getElementById("cart-total");
  const badge = document.getElementById("cart-badge");

  let cartData = JSON.parse(localStorage.getItem("cart")) || [];

  if (!items) return;

  items.innerHTML = "";

  let total = 0;
  let count = 0;

  cartData.forEach((item, index) => {
    const price = Number(item.price.replace(/[^0-9]/g, ""));
    total += price * item.qty;
    count += item.qty;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <div class="cart-left">
        <div class="cart-img">
          <img src="${item.image}">
        </div>

        <div class="cart-text">
          <h4>${item.name}</h4>
          <p>${item.price}</p>
        </div>
      </div>

      <div class="cart-right">
        <div class="cart-controls">
          <button onclick="decreaseQty(${index})">-</button>
          <span>${item.qty}</span>
          <button onclick="increaseQty(${index})">+</button>
        </div>

        <button class="remove-btn" onclick="removeItem(${index})">✕</button>
      </div>
    `;

    items.appendChild(div);
  });

  countEl.textContent = count;
  totalEl.textContent = "$" + total.toLocaleString();

  if (badge) {
    badge.style.display = count > 0 ? "flex" : "none";
    badge.textContent = count;
  }
}

// ===============================
// CART ACTIONS
// ===============================

function increaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].qty++;
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function decreaseQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart[index].qty > 1) {
    cart[index].qty--;
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// ===============================
// CLEAR CART
// ===============================

const clearBtn = document.getElementById("clear-cart");

if (clearBtn) {
  clearBtn.onclick = () => {
    localStorage.removeItem("cart");
    renderCart();
  };
}

// ===============================
// INIT
// ===============================

renderCart();


// ===============================
// ✅ FIXED CHECKOUT BUTTON
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  const checkoutBtn = document.querySelector(".checkout-btn");

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      if (cart.length === 0) {
        alert("Cart is empty");
        return;
      }

      window.location.href = "checkout.html";
    });
  }
});


// ===============================
// ✅ LOAD CHECKOUT (CLEAN VERSION)
// ===============================
function loadCheckout() {
  const container = document.getElementById("summary-items");

  // Not on checkout page
  if (!container) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  container.innerHTML = "";

  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty</p>";
    return;
  }

  cart.forEach(item => {
    const price = Number(item.price.replace(/[^0-9]/g, ""));
    total += price * item.qty;

    const div = document.createElement("div");
    div.classList.add("summary-item");

    div.innerHTML = `
      <img src="${item.image}">
      <div>
        <h4>${item.name}</h4>
        <p>${item.price}</p>
      </div>
      <span>x${item.qty}</span>
    `;

    container.appendChild(div);
  });

  const shipping = 50;
  const vat = Math.floor(total * 0.2);
  const grand = total + shipping;

  document.getElementById("sum-total").textContent = "$ " + total.toLocaleString();
  document.getElementById("sum-vat").textContent = "$ " + vat.toLocaleString();
  document.getElementById("sum-grand").textContent = "$ " + grand.toLocaleString();
}


// ===============================
// ✅ PAYMENT TOGGLE
// ===============================
function setupPaymentToggle() {
  const emoney = document.getElementById("pay-emoney");
  const cash = document.getElementById("pay-cash");

  const emoneyFields = document.getElementById("emoney-fields");
  const cashInfo = document.getElementById("cash-info");

  if (!emoney || !cash) return;

  function toggle() {
    if (emoney.checked) {
      emoneyFields.style.display = "flex";
      cashInfo.classList.add("hidden");
    } else {
      emoneyFields.style.display = "none";
      cashInfo.classList.remove("hidden");
    }
  }

  emoney.addEventListener("change", toggle);
  cash.addEventListener("change", toggle);

  toggle(); // run once on load
}


// ===============================
// ✅ FORM VALIDATION (NO ALERT)
// ===============================
function setupCheckout() {
  const payBtn = document.getElementById("pay-btn");

  if (!payBtn) return;

  payBtn.addEventListener("click", () => {
    let isValid = true;

    function showError(input, message) {
      let error = input.nextElementSibling;

      // create error element if not exist
      if (!error || !error.classList.contains("error-text")) {
        error = document.createElement("small");
        error.classList.add("error-text");
        input.parentNode.appendChild(error);
      }

      error.textContent = message;
      input.classList.add("error");
    }

    function clearError(input) {
      let error = input.nextElementSibling;
      if (error && error.classList.contains("error-text")) {
        error.textContent = "";
      }
      input.classList.remove("error");
    }

    // Inputs
    const fields = [
      { id: "name", msg: "Name is required" },
      { id: "email", msg: "Email is required" },
      { id: "phone", msg: "Phone is required" },
      { id: "address", msg: "Address is required" },
      { id: "zip", msg: "ZIP code is required" },
      { id: "city", msg: "City is required" },
      { id: "country", msg: "Country is required" }
    ];

    fields.forEach(f => {
      const input = document.getElementById(f.id);
      if (!input) return;

      if (!input.value.trim()) {
        showError(input, f.msg);
        isValid = false;
      } else {
        clearError(input);
      }
    });

    // e-Money validation
    const emoney = document.getElementById("pay-emoney");

    if (emoney && emoney.checked) {
      const number = document.getElementById("emoney-number");
      const pin = document.getElementById("emoney-pin");

      if (!number.value.trim()) {
        showError(number, "e-Money number required");
        isValid = false;
      } else clearError(number);

      if (!pin.value.trim()) {
        showError(pin, "PIN required");
        isValid = false;
      } else clearError(pin);
    }

    if (!isValid) return;

    // SUCCESS
    showSuccessModal();
  });
}

// ===============================
// ✅ INIT
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  loadCheckout();
  setupPaymentToggle();
  setupCheckout();
});

// SELECT ELEMENTS
const radios = document.querySelectorAll('input[name="payment"]');
const emoneyFields = document.getElementById("emoney-fields");
const cashInfo = document.getElementById("cash-info");

// LOOP THROUGH RADIO BUTTONS
radios.forEach(radio => {
  radio.addEventListener("change", () => {

    // REMOVE ACTIVE BORDER FROM ALL
    document.querySelectorAll(".radio-box").forEach(box => {
      box.classList.remove("active");
    });

    // ADD ACTIVE BORDER TO SELECTED
    radio.parentElement.classList.add("active");

    // TOGGLE CONTENT BASED ON SELECTION
    if (radio.value === "emoney") {
      emoneyFields.classList.remove("hidden");
      cashInfo.classList.add("hidden");
    } else {
      emoneyFields.classList.add("hidden");
      cashInfo.classList.remove("hidden");
    }
  });
});


// ===============================
// ✅ SUCCESS MODAL (CLEAN VERSION)
// ===============================

let expanded = false;

function showSuccessModal() {
  const modal = document.getElementById("success-modal");
  const container = document.getElementById("success-items");
  const grandEl = document.getElementById("success-grand");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) return;

  // ================= TOTAL =================
  let total = 0;
  cart.forEach(item => {
    const price = Number(item.price.replace(/[^0-9]/g, ""));
    total += price * item.qty;
  });

  const grand = total + 50;
  grandEl.textContent = "$ " + grand.toLocaleString();

  // ================= RENDER =================
  renderItems(cart);

  // SHOW MODAL
  modal.classList.remove("hidden");

  // CLEAR CART
  localStorage.removeItem("cart");
}


// ===============================
// ✅ RENDER ITEMS (WITH TOGGLE)
// ===============================

function renderItems(cart) {
  const container = document.getElementById("success-items");

  container.innerHTML = "";

  // 👉 COLLAPSED VIEW
  if (!expanded) {
    const first = cart[0];

    container.innerHTML = `
      <div class="summary-flex">
        <div style="display:flex; gap:15px; align-items:center;">
          <img src="${first.image}">
          <nav>
            <h4>${first.name}</h4>
            <p>${first.price}</p>
          </nav>
        </div>
        <span>x${first.qty}</span>
      </div>
    `;

    // OTHER ITEMS TEXT
    if (cart.length > 1) {
      const others = document.createElement("p");
      others.className = "other-items";
      others.textContent = `and ${cart.length - 1} other item(s)`;

      others.onclick = () => {
        expanded = true;
        renderItems(cart);
      };

      container.appendChild(others);
    }

  } else {
    // 👉 EXPANDED VIEW (ALL ITEMS)
    cart.forEach(item => {
      const div = document.createElement("div");
      div.className = "summary-flex";

      div.innerHTML = `
        <div style="display:flex; gap:15px; align-items:center;">
          <img src="${item.image}">
          <nav>
            <h4>${item.name}</h4>
            <p>${item.price}</p>
          </nav>
        </div>
        <span>x${item.qty}</span>
      `;

      container.appendChild(div);
    });

    // VIEW LESS
    const less = document.createElement("p");
    less.className = "other-items";
    less.textContent = "View less";

    less.onclick = () => {
      expanded = false;
      renderItems(cart);
    };

    container.appendChild(less);
  }
}


// ===============================
// ✅ BACK HOME BUTTON
// ===============================

document.getElementById("back-home").onclick = () => {
  window.location.href = "index.html";
};

