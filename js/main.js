(() => {
  const D = SITE_DATA;
  const CURR = D.brand.currency;

  // Unified catalog lookup (all menu items + deals + signature dishes)
  const CATALOG = {};
  [...D.signatureDishes, ...D.menuItems].forEach((item) => {
    if (!CATALOG[item.id]) CATALOG[item.id] = item;
  });

  // ================= UNIFIED ONLINE ORDER CART & WHATSAPP =================
  const cart = {}; // id -> qty
  let orderType = "Delivery";

  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const navCartCount = document.getElementById("navCartCount");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotalAmount = document.getElementById("cartTotalAmount");
  const cartAddressInput = document.getElementById("cartAddress");

  function openCart() {
    cartDrawer.classList.remove("hidden");
    cartBackdrop.classList.remove("hidden");
    renderCart();
  }

  function closeCart() {
    cartDrawer.classList.add("hidden");
    cartBackdrop.classList.add("hidden");
  }

  function addToCart(id, qty = 1, shouldOpen = false) {
    if (!CATALOG[id]) return;
    cart[id] = (cart[id] || 0) + qty;
    renderCart();
    if (shouldOpen) openCart();
  }

  function updateCartQty(id, delta) {
    if (!cart[id]) return;
    cart[id] += delta;
    if (cart[id] <= 0) delete cart[id];
    renderCart();
  }

  function renderCart() {
    const entries = Object.entries(cart);
    let totalCount = 0;
    let totalPrice = 0;

    entries.forEach(([id, qty]) => {
      const item = CATALOG[id];
      if (!item) return;
      totalCount += qty;
      totalPrice += item.price * qty;
    });

    navCartCount.textContent = totalCount;
    cartTotalAmount.textContent = `${CURR} ${totalPrice.toLocaleString()}/-`;

    if (entries.length === 0) {
      cartItemsList.innerHTML = `<p class="cart-empty">Your cart is empty. Add any dish or deal to order online via WhatsApp.</p>`;
      return;
    }

    cartItemsList.innerHTML = entries
      .map(([id, qty]) => {
        const item = CATALOG[id];
        return `
          <div class="cart-item-row">
            <img src="${item.image}" alt="${item.name}" style="${item.cropPosition ? `object-position:${item.cropPosition};` : ""}" />
            <div>
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">${CURR} ${(item.price * qty).toLocaleString()}/-</div>
            </div>
            <div class="cart-qty-ctrl">
              <button type="button" data-cid="${id}" data-delta="-1">−</button>
              <span>${qty}</span>
              <button type="button" data-cid="${id}" data-delta="1">+</button>
            </div>
          </div>
        `;
      })
      .join("");

    cartItemsList.querySelectorAll(".cart-qty-ctrl button").forEach((btn) => {
      btn.addEventListener("click", () => updateCartQty(btn.dataset.cid, Number(btn.dataset.delta)));
    });
  }

  function initCartUI() {
    document.getElementById("openCartBtn").addEventListener("click", openCart);
    document.getElementById("headerOrderNowBtn").addEventListener("click", openCart);
    document.getElementById("closeCartBtn").addEventListener("click", closeCart);
    cartBackdrop.addEventListener("click", closeCart);

    document.querySelectorAll(".cart-type-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        orderType = btn.dataset.type;
        document.querySelectorAll(".cart-type-btn").forEach((b) => b.classList.toggle("active", b === btn));
        cartAddressInput.classList.toggle("hidden", orderType === "Takeaway");
      });
    });

    document.getElementById("whatsappCheckoutBtn").addEventListener("click", () => {
      const entries = Object.entries(cart);
      const err = document.getElementById("cartError");
      if (entries.length === 0) {
        err.textContent = "Please add at least one item to your cart.";
        return;
      }
      const name = document.getElementById("cartName").value.trim();
      const phone = document.getElementById("cartPhone").value.trim();
      const address = cartAddressInput.value.trim();
      const notes = document.getElementById("cartNotes").value.trim();

      if (!name || !phone || (orderType === "Delivery" && !address)) {
        err.textContent = "Please fill in your name, phone" + (orderType === "Delivery" ? ", and delivery address." : ".");
        return;
      }
      err.textContent = "";

      let total = 0;
      const lines = entries.map(([id, qty]) => {
        const item = CATALOG[id];
        const sub = item.price * qty;
        total += sub;
        return `• ${qty}x ${item.name} — Rs. ${sub.toLocaleString()}/-`;
      });

      const msg = [
        `*NEW ONLINE ORDER — MUSTARD & KETCHUP (M&K)*`,
        `Order Type: *${orderType}*`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        orderType === "Delivery" ? `Address: ${address}` : null,
        notes ? `Notes: ${notes}` : null,
        ``,
        `*Items:*`,
        ...lines,
        ``,
        `*Total: Rs. ${total.toLocaleString()}/-*`
      ]
        .filter((x) => x !== null)
        .join("\n");

      const waUrl = `https://wa.me/${D.brand.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, "_blank", "noopener");
    });

    renderCart();
  }

  // ================= 0. OPEN NOW PILL & MARQUEE =================
  function initMarqueeAndStatus() {
    const track = document.getElementById("heroMarquee");
    const items = [...D.marqueeItems, ...D.marqueeItems, ...D.marqueeItems];
    track.innerHTML = items
      .map((t) => `<span>${t}<span class="marquee-star">✦</span></span>`)
      .join("");

    const pillText = document.getElementById("openNowText");
    const hour = new Date().getHours();
    const isOpen = hour >= 12 || hour < 2;
    pillText.textContent = isOpen
      ? `OPEN NOW · UNTIL ${D.brand.hours.displayClose}`
      : `OPENS AT 12:00 PM · UNTIL ${D.brand.hours.displayClose}`;
  }

  // ================= 1. HERO ROTATING TABLE =================
  function initHeroTable() {
    const dishes = D.signatureDishes;
    const ring = document.getElementById("heroPlatesRing");
    const table = document.getElementById("heroTable");
    const stage = document.getElementById("heroTableStage");
    const dotsWrap = document.getElementById("heroDots");
    const burst = document.getElementById("ingredientsBurst");

    let current = 0;
    let tableAngle = 0;
    let isZoomed = false;

    const slots = dishes.map((dish, i) => {
      const slot = document.createElement("div");
      slot.className = "hero-plate-slot";
      slot.innerHTML = `
        <button type="button" class="hero-plate-btn" aria-label="${dish.name}">
          <img src="${dish.image}" alt="${dish.name}" style="${dish.cropPosition ? `object-position:${dish.cropPosition};` : ""}" />
        </button>
      `;
      slot.addEventListener("click", () => {
        if (i === current) triggerViewDish();
        else goTo(i);
      });
      ring.appendChild(slot);

      const dot = document.createElement("span");
      dot.className = "hero-dot";
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);

      return slot;
    });

    function positionSlots(angleOffset) {
      const stageW = stage.clientWidth || 560;
      const radius = stageW * 0.38;
      slots.forEach((slot, i) => {
        const deg = i * 45 - 180;
        const rad = (deg * Math.PI) / 180;
        slot.style.transform = `translate(${Math.cos(rad) * radius}px, ${Math.sin(rad) * radius}px)`;
        slot.querySelector(".hero-plate-btn").style.transform = `rotate(${-angleOffset}deg)`;
      });
    }

    function updateText(dish, idx) {
      document.getElementById("heroIndex").textContent = String(idx + 1).padStart(2, "0");
      document.getElementById("heroCategory").textContent = dish.category;
      document.getElementById("heroTitleMain").textContent = dish.name;
      document.getElementById("heroTitleSub").textContent = dish.highlight;
      document.getElementById("heroDesc").textContent = dish.description;
      document.getElementById("heroPrice").textContent = `${CURR} ${dish.price}/-`;

      slots.forEach((s, i) => s.classList.toggle("active", i === idx));
      dotsWrap.querySelectorAll(".hero-dot").forEach((d, i) => d.classList.toggle("active", i === idx));
    }

    function goTo(idx) {
      isZoomed = false;
      slots.forEach((s) => s.classList.remove("zoomed"));
      current = ((idx % dishes.length) + dishes.length) % dishes.length;
      tableAngle = -current * 45;
      table.style.transform = `rotate(${tableAngle}deg)`;
      positionSlots(tableAngle);
      updateText(dishes[current], current);
    }

    function triggerViewDish() {
      isZoomed = !isZoomed;
      slots[current].classList.toggle("zoomed", isZoomed);
      if (!isZoomed) return;

      burst.innerHTML = "";
      const items = dishes[current].ingredients || ["🌶️", "🧀", "🥒", "🍅"];
      items.forEach((emoji, idx) => {
        const chip = document.createElement("span");
        chip.className = "burst-chip";
        chip.textContent = emoji;
        const angle = (idx / items.length) * Math.PI * 2;
        const dist = 95 + (idx % 2) * 35;
        chip.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
        chip.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
        chip.style.setProperty("--rot", `${(idx % 2 === 0 ? 1 : -1) * 35}deg`);
        burst.appendChild(chip);
      });
    }

    document.getElementById("heroPrev").addEventListener("click", () => goTo(current - 1));
    document.getElementById("heroNext").addEventListener("click", () => goTo(current + 1));
    document.getElementById("viewDishBtn").addEventListener("click", triggerViewDish);
    document.getElementById("heroAddToCartBtn").addEventListener("click", () => {
      addToCart(dishes[current].id, 1, true);
    });

    let dragging = false;
    let startAngle = 0;
    let dragStartTable = 0;

    function getPointerAngle(e) {
      const rect = stage.getBoundingClientRect();
      return (Math.atan2(e.clientY - (rect.top + rect.height / 2), e.clientX - (rect.left + rect.width / 2)) * 180) / Math.PI;
    }

    table.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".hero-plate-btn")) return;
      dragging = true;
      table.classList.add("dragging");
      startAngle = getPointerAngle(e);
      dragStartTable = tableAngle;
      table.setPointerCapture(e.pointerId);
    });

    table.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      tableAngle = dragStartTable + (getPointerAngle(e) - startAngle);
      table.style.transform = `rotate(${tableAngle}deg)`;
      positionSlots(tableAngle);
    });

    table.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      table.classList.remove("dragging");
      goTo(Math.round(-tableAngle / 45));
    });

    // Smooth auto-rotate when user is at the top & not interacting
    let isHovered = false;
    stage.addEventListener("mouseenter", () => { isHovered = true; });
    stage.addEventListener("mouseleave", () => { isHovered = false; });

    setInterval(() => {
      if (dragging || isHovered || isZoomed) return;
      if (window.scrollY > window.innerHeight * 0.75) return;
      goTo(current + 1);
    }, 3600);

    window.addEventListener("resize", () => positionSlots(tableAngle));
    goTo(0);
  }

  // ================= 2. SET YOUR OWN TABLE (FULL MENU + WHATSAPP HANDOFF) =================
  function initSetTable() {
    const allDishes = D.menuItems;
    const categories = ["CHICKEN BURGERS", "BEEF BURGERS", "FRIES", "BROAST", "SANDWICHES", "WRAPS", "DEALS", "ADD-ONS"];
    let activeCat = categories[0];
    const order = {};

    const tabsWrap = document.getElementById("tableCategoryTabs");
    const listWrap = document.getElementById("tableDishList");
    const surface = document.getElementById("customTableSurface");
    const emptyHint = document.getElementById("customTableEmpty");
    const ticketItems = document.getElementById("ticketItems");
    const ticketCount = document.getElementById("ticketCount");
    const ticketTotal = document.getElementById("ticketTotal");

    const spots = [
      { x: 50, y: 24 },
      { x: 76, y: 42 },
      { x: 68, y: 74 },
      { x: 32, y: 74 },
      { x: 24, y: 42 },
      { x: 50, y: 50 }
    ];

    function renderTabs() {
      tabsWrap.innerHTML = categories
        .map((c) => `<button type="button" class="cat-tab ${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`)
        .join("");
      tabsWrap.querySelectorAll(".cat-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.dataset.cat;
          renderTabs();
          renderDishes();
        });
      });
    }

    function renderDishes() {
      const filtered = allDishes.filter((d) => d.category === activeCat);
      listWrap.innerHTML = filtered
        .map((d) => {
          const qty = order[d.id] || 0;
          return `
            <div class="table-dish-row">
              <div class="dish-thumb-wrap">
                <img src="${d.image}" alt="${d.name}" style="${d.cropPosition ? `object-position:${d.cropPosition};` : ""}" />
                ${qty > 0 ? `<span class="thumb-badge">${qty}</span>` : ""}
              </div>
              <div>
                <div class="dish-row-name">${d.name}</div>
                <p class="dish-row-desc">${d.description}</p>
              </div>
              <div class="dish-row-price">${CURR} ${d.price}/-</div>
              <button type="button" class="add-dish-btn" data-id="${d.id}" aria-label="Add ${d.name}">+</button>
            </div>
          `;
        })
        .join("");

      listWrap.querySelectorAll(".add-dish-btn").forEach((btn) => {
        btn.addEventListener("click", () => addDish(btn.dataset.id));
      });
    }

    function addDish(id) {
      order[id] = (order[id] || 0) + 1;
      syncOrderUI();
    }

    function removeDish(id) {
      if (!order[id]) return;
      order[id] -= 1;
      if (order[id] <= 0) delete order[id];
      syncOrderUI();
    }

    function syncOrderUI() {
      renderDishes();
      const entries = Object.entries(order);
      surface.querySelectorAll(".dropped-plate").forEach((el) => el.remove());
      emptyHint.classList.toggle("hidden", entries.length > 0);

      let totalQty = 0;
      let totalCost = 0;

      entries.forEach(([id, qty], idx) => {
        const dish = allDishes.find((d) => d.id === id);
        if (!dish) return;
        totalQty += qty;
        totalCost += dish.price * qty;

        const spot = spots[idx % spots.length];
        const plate = document.createElement("div");
        plate.className = "dropped-plate";
        plate.style.left = `${spot.x}%`;
        plate.style.top = `${spot.y}%`;
        plate.innerHTML = `
          <img src="${dish.image}" alt="${dish.name}" style="${dish.cropPosition ? `object-position:${dish.cropPosition};` : ""}" />
          ${qty > 1 ? `<span class="plate-qty-badge">×${qty}</span>` : ""}
        `;
        surface.appendChild(plate);
      });

      ticketCount.textContent = `— ${totalQty} ITEM${totalQty === 1 ? "" : "S"}`;
      ticketTotal.textContent = `${CURR} ${totalCost.toLocaleString()}/-`;

      if (entries.length === 0) {
        ticketItems.innerHTML = `<p class="ticket-empty-msg">No dishes placed yet. Tap + to add.</p>`;
      } else {
        ticketItems.innerHTML = entries
          .map(([id, qty]) => {
            const dish = allDishes.find((d) => d.id === id);
            return `
              <div class="ticket-line">
                <span><strong>${qty}×</strong> ${dish.name}</span>
                <span>${CURR} ${(dish.price * qty).toLocaleString()}/-</span>
                <button type="button" class="ticket-remove" data-id="${id}" aria-label="Remove">−</button>
              </div>
            `;
          })
          .join("");
        ticketItems.querySelectorAll(".ticket-remove").forEach((b) => {
          b.addEventListener("click", () => removeDish(b.dataset.id));
        });
      }
    }

    document.getElementById("clearTableBtn").addEventListener("click", () => {
      Object.keys(order).forEach((k) => delete order[k]);
      syncOrderUI();
    });

    document.getElementById("orderWithBookingBtn").addEventListener("click", () => {
      const entries = Object.entries(order);
      const banner = document.getElementById("bookingPreorderBanner");
      if (entries.length > 0) {
        let sum = 0;
        const names = entries.map(([id, q]) => {
          const d = allDishes.find((x) => x.id === id);
          sum += d.price * q;
          return `${q}× ${d.name}`;
        });
        banner.textContent = `Pre-order attached · ${CURR} ${sum.toLocaleString()}/- · ${names.join(", ")}`;
        banner.classList.remove("hidden");
      }
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("tableToWhatsappBtn").addEventListener("click", () => {
      const entries = Object.entries(order);
      entries.forEach(([id, qty]) => {
        cart[id] = (cart[id] || 0) + qty;
      });
      openCart();
    });

    renderTabs();
    renderDishes();
  }

  // ================= 3. ALL 7 OFFICIAL DEALS =================
  function initCombos() {
    const grid = document.getElementById("combosGrid");
    grid.innerHTML = D.combos
      .map(
        (c) => `
        <article class="combo-card">
          <div class="combo-img-wrap">
            <img src="${c.image}" alt="${c.title}" />
            <span class="combo-tag">${c.tag}</span>
            <span class="combo-badge">${c.badge}</span>
            <span class="combo-rating">${c.rating} ★ | ${c.reviews}</span>
          </div>
          <div class="combo-body">
            <h3 class="combo-title">${c.title}</h3>
            <p class="combo-items">${c.items}</p>
            <div class="combo-price-row">
              <span class="combo-new">${CURR} ${c.price.toLocaleString()}/-</span>
              <button type="button" class="combo-add-btn" data-id="${c.id}">+ ADD TO CART</button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    grid.querySelectorAll(".combo-add-btn").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(btn.dataset.id, 1, true));
    });
  }

  // ================= 4. DINING STRIPS =================
  function initDiningStrips() {
    const container = document.getElementById("diningStrips");
    let tapLockScrollY = null;

    container.innerHTML = D.diningStrips
      .map(
        (s, i) => `
        <div class="dining-strip ${i === 0 ? "open" : ""}" data-idx="${i}">
          <img src="${s.image}" alt="${s.title}" />
          <span class="strip-vertical-label">${s.label}</span>
          <div class="strip-open-caption">
            <span>MUSTARD &amp; KETCHUP</span>
            <h3>${s.title}</h3>
            <p>${s.sub}</p>
          </div>
        </div>
      `
      )
      .join("");

    const strips = [...container.querySelectorAll(".dining-strip")];
    function openStrip(idx) {
      strips.forEach((st, i) => st.classList.toggle("open", i === idx));
    }

    strips.forEach((st, i) => {
      st.addEventListener("mouseenter", () => { if (window.innerWidth > 980) openStrip(i); });
      st.addEventListener("click", () => { openStrip(i); tapLockScrollY = window.scrollY; });
    });

    window.addEventListener("scroll", () => {
      if (window.innerWidth > 980) return;
      if (tapLockScrollY !== null && Math.abs(window.scrollY - tapLockScrollY) < window.innerHeight * 0.33) return;
      tapLockScrollY = null;
      const targetY = window.innerHeight * 0.55;
      strips.forEach((st, i) => {
        const rect = st.getBoundingClientRect();
        if (rect.top <= targetY && rect.bottom >= targetY) openStrip(i);
      });
    }, { passive: true });
  }

  // ================= 5. JELLY RIBBON & IRRESISTIBLE REEL =================
  function initReelAndRibbon() {
    const track = document.getElementById("reelTrack");
    track.innerHTML = D.reelCards
      .map(
        (c) => `
        <article class="reel-card">
          <div class="reel-card-num">${c.num}</div>
          <div class="reel-card-inner">
            <img src="${c.image}" alt="${c.name}" />
            <span class="reel-card-price-pill">${CURR} ${c.price.toLocaleString()}/-</span>
            <div class="reel-card-title">${c.name}</div>
            <button type="button" class="reel-card-add" data-id="${c.id}">+ ADD</button>
          </div>
        </article>
      `
      )
      .join("");

    track.querySelectorAll(".reel-card-add").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(btn.dataset.id, 1, true));
    });

    const words = ["Wildly", "Seriously", "Boldly"];
    const typingEl = document.getElementById("typingWord");
    let wIdx = 0;
    let cIdx = words[0].length;
    let deleting = true;

    setInterval(() => {
      if (deleting) {
        cIdx--;
        if (cIdx <= 0) { deleting = false; wIdx = (wIdx + 1) % words.length; }
      } else {
        cIdx++;
        if (cIdx >= words[wIdx].length) deleting = true;
      }
      typingEl.textContent = words[wIdx].slice(0, Math.max(0, cIdx));
    }, 130);

    const spacer = document.getElementById("reelPinSpacer");
    const fill = document.getElementById("reelProgressFill");
    const counter = document.getElementById("reelCounter");
    let curX = 0;
    let lastP = -1;

    function updateReel() {
      const rect = spacer.getBoundingClientRect();
      const span = spacer.offsetHeight - window.innerHeight;
      if (span <= 0) return;
      const p = Math.min(Math.max(-rect.top, 0), span) / span;
      const maxX = Math.max(track.scrollWidth - window.innerWidth + 80, 0);
      const targetX = -p * maxX;
      curX += (targetX - curX) * 0.14;
      const wobble = Math.max(Math.min((targetX - curX) * 0.04, 7), -7);

      track.style.transform = `translate3d(${curX}px, 0, 0)`;
      track.querySelectorAll(".reel-card").forEach((card, idx) => {
        card.style.transform = `rotate(${wobble + (idx % 2 === 0 ? -1 : 1)}deg)`;
      });

      if (Math.abs(p - lastP) > 0.002) {
        lastP = p;
        fill.style.width = `${Math.max(12, p * 100)}%`;
        const num = Math.min(8, Math.max(1, Math.round(p * 7) + 1));
        counter.textContent = `${String(num).padStart(2, "0")} / 08`;
      }
      requestAnimationFrame(updateReel);
    }
    requestAnimationFrame(updateReel);

    const bgPath = document.getElementById("jellyRibbonBgPath");
    const txtPath = document.getElementById("jellyRibbonTextPath");
    const txtEl = document.getElementById("jellyTextPathEl");
    const ribbonWrap = document.getElementById("jellyRibbonWrap");
    let mouseOffset = 0;
    let phase = 0;

    ribbonWrap.addEventListener("mousemove", (e) => {
      const rect = ribbonWrap.getBoundingClientRect();
      mouseOffset = ((e.clientY - rect.top) / rect.height - 0.5) * 46;
    });
    ribbonWrap.addEventListener("mouseleave", () => { mouseOffset = 0; });

    function animateRibbon() {
      phase += 0.035;
      const y1 = 60 + Math.sin(phase) * 14 + mouseOffset;
      const y2 = 60 - Math.sin(phase) * 14 - mouseOffset * 0.6;
      bgPath.setAttribute("d", `M-40,60 Q360,${y1} 720,60 T1480,${y2}`);
      txtPath.setAttribute("d", `M-40,66 Q360,${y1 + 6} 720,66 T1480,${y2 + 6}`);
      txtEl.setAttribute("startOffset", `${-((phase * 2.4) % 25)}%`);
      requestAnimationFrame(animateRibbon);
    }
    requestAnimationFrame(animateRibbon);
  }

  // ================= 6. OFFERS SLIDER =================
  function initOffers() {
    let idx = 0;
    const dotsWrap = document.getElementById("offerDots");

    function renderOffer(i) {
      idx = ((i % D.offers.length) + D.offers.length) % D.offers.length;
      const o = D.offers[idx];
      document.getElementById("offerEyebrow").textContent = o.eyebrow;
      document.getElementById("offerTitleMain").textContent = o.title;
      document.getElementById("offerTitleGold").textContent = o.highlight;
      document.getElementById("offerSub").textContent = o.sub;
      document.getElementById("offerSave").textContent = o.save;
      document.getElementById("offerImg").src = o.image;

      dotsWrap.innerHTML = D.offers
        .map((_, di) => `<span class="offer-dot ${di === idx ? "active" : ""}" data-i="${di}"></span>`)
        .join("");
      dotsWrap.querySelectorAll(".offer-dot").forEach((d) => {
        d.addEventListener("click", () => renderOffer(Number(d.dataset.i)));
      });
    }

    document.getElementById("offerPrev").addEventListener("click", () => renderOffer(idx - 1));
    document.getElementById("offerNext").addEventListener("click", () => renderOffer(idx + 1));
    document.getElementById("offerOrderBtn").addEventListener("click", () => {
      addToCart(D.offers[idx].id, 1, true);
    });
    renderOffer(0);
  }

  // ================= 7. 3D MENU BOOK =================
  function initMenuBook() {
    const container = document.getElementById("bookContainer");
    const spacer = document.getElementById("menuBookSpacer");
    const chipsWrap = document.getElementById("chapterChips");
    const pages = D.menuBook;

    const leaves = pages.map((p, i) => {
      const leaf = document.createElement("div");
      leaf.className = "book-leaf";
      leaf.style.zIndex = pages.length - i;

      if (i === 0) {
        leaf.innerHTML = `
          <div class="leaf-face leaf-cover">
            <img src="${p.image}" alt="Mustard &amp; Ketchup Cover" />
            <h3>${p.title}</h3>
            <p>${p.subtitle}</p>
          </div>
          <div class="leaf-face leaf-back book-photo-page">
            <img src="${pages[1].image}" alt="${pages[1].title}" />
            <h4>WELCOME TO M&amp;K</h4>
            <p>${p.intro}</p>
          </div>
        `;
      } else {
        const nextImg = pages[i + 1] ? pages[i + 1].image : p.image;
        const nextTitle = pages[i + 1] ? pages[i + 1].title : "ORDER ON WHATSAPP";
        leaf.innerHTML = `
          <div class="leaf-face">
            <div class="book-menu-header">
              <span>CHAPTER ${i}</span>
              <h4>${p.title}</h4>
            </div>
            <div class="book-items-list">
              ${p.items
                .map(
                  (item) => `
                  <div class="book-item-row">
                    <div class="book-item-top">
                      <span class="book-item-name">${item.name}</span>
                      <span class="book-leader"></span>
                      <span class="book-item-price">${CURR} ${item.price.toLocaleString()}/-</span>
                    </div>
                    <span class="book-item-desc">${item.desc}</span>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
          <div class="leaf-face leaf-back book-photo-page">
            <img src="${nextImg}" alt="${nextTitle}" />
            <h4>${nextTitle}</h4>
            <p>Takeaway &amp; Delivery: 0305-3610387 · GoLootlo · foodpanda</p>
          </div>
        `;
      }
      container.appendChild(leaf);
      return leaf;
    });

    chipsWrap.innerHTML = pages
      .map((p, i) => `<button type="button" class="chapter-chip ${i === 0 ? "active" : ""}" data-i="${i}">${p.chapter}</button>`)
      .join("");

    let currentP = 0;

    function scrollToPage(pageIdx) {
      const top = spacer.offsetTop;
      const span = spacer.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + span * (pageIdx / pages.length), behavior: "smooth" });
    }

    chipsWrap.querySelectorAll(".chapter-chip").forEach((c) => {
      c.addEventListener("click", () => scrollToPage(Number(c.dataset.i)));
    });
    document.getElementById("bookPrevBtn").addEventListener("click", () => scrollToPage(Math.max(0, Math.round(currentP) - 1)));
    document.getElementById("bookNextBtn").addEventListener("click", () => scrollToPage(Math.min(pages.length - 1, Math.round(currentP) + 1)));

    function renderBook() {
      const rect = spacer.getBoundingClientRect();
      const span = spacer.offsetHeight - window.innerHeight;
      const target = span > 0 ? Math.min(Math.max(-rect.top / span, 0), 1) * pages.length : 0;
      currentP += (target - currentP) * 0.12;

      leaves.forEach((leaf, i) => {
        const t = Math.min(Math.max((currentP - i - 0.08) / 0.82, 0), 1);
        leaf.style.transform = `rotateY(${-180 * t}deg)`;
        leaf.style.zIndex = t > 0.5 ? i + 1 : pages.length - i;
      });

      const shiftX = currentP > 0.25 && window.innerWidth > 980 ? 50 : 0;
      container.style.transform = `translateX(${shiftX}%)`;

      const activeChip = Math.min(pages.length - 1, Math.floor(currentP + 0.35));
      chipsWrap.querySelectorAll(".chapter-chip").forEach((c, i) => c.classList.toggle("active", i === activeChip));

      requestAnimationFrame(renderBook);
    }
    requestAnimationFrame(renderBook);
  }

  // ================= 8. CRUNCH & SAUCE WIPE =================
  function initWipe() {
    const frame = document.getElementById("wipeFrame");
    const topLayer = document.getElementById("wipeTopLayer");
    const divider = document.getElementById("wipeDivider");
    let touched = false;

    function setWipe(p) {
      const pct = Math.min(Math.max(p, 8), 92);
      topLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      divider.style.left = `${pct}%`;
    }

    let t = 0;
    function autoSweep() {
      if (!touched) { t += 0.02; setWipe(50 + Math.sin(t) * 24); }
      requestAnimationFrame(autoSweep);
    }
    requestAnimationFrame(autoSweep);

    let dragging = false;
    frame.addEventListener("pointerdown", (e) => {
      touched = true;
      dragging = true;
      const rect = frame.getBoundingClientRect();
      setWipe(((e.clientX - rect.left) / rect.width) * 100);
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const rect = frame.getBoundingClientRect();
      setWipe(((e.clientX - rect.left) / rect.width) * 100);
    });
    window.addEventListener("pointerup", () => { dragging = false; });
  }

  // ================= 9. EVERY NIGHT HAS A MOOD =================
  function initNights() {
    const wrap = document.getElementById("nightsMarqueeWrap");
    const track = document.getElementById("nightsTrack");
    const list = [...D.nights, ...D.nights];

    track.innerHTML = list
      .map(
        (n) => `
        <article class="night-card">
          <div class="night-img-wrap">
            <img src="${n.image}" alt="${n.title}" />
            <span class="night-day-pill">${n.day}</span>
          </div>
          <div class="night-bar">
            <h4>${n.title}</h4>
            <span class="night-arrow">↗</span>
          </div>
          <div class="night-details">
            <div class="night-when-row"><span>Price</span><span>${n.when}</span></div>
            <p>${n.desc}</p>
          </div>
        </article>
      `
      )
      .join("");

    track.querySelectorAll(".night-card").forEach((card) => {
      card.addEventListener("click", () => {
        const wasOpen = card.classList.contains("open");
        track.querySelectorAll(".night-card").forEach((c) => c.classList.remove("open"));
        card.classList.toggle("open", !wasOpen);
        wrap.classList.toggle("paused", !wasOpen);
      });
    });
  }

  // ================= 10. BOOKING & 3D VENUE MODAL =================
  function initBookingAndModal() {
    const state = { date: "Today", time: "7:30 PM", zoneId: "window", guests: 2 };
    const dates = ["Today", "Tomorrow", "Fri", "Sat", "Sun"];
    const times = ["1:30 PM", "4:00 PM", "7:30 PM", "9:30 PM", "11:30 PM"];

    const dateChips = document.getElementById("dateChips");
    const timeChips = document.getElementById("timeChips");
    const zoneChips = document.getElementById("zoneChips");

    function renderBookingControls() {
      dateChips.innerHTML = dates
        .map((d) => `<button type="button" class="choice-chip ${d === state.date ? "active" : ""}" data-d="${d}">${d}</button>`)
        .join("");
      dateChips.querySelectorAll(".choice-chip").forEach((b) =>
        b.addEventListener("click", () => { state.date = b.dataset.d; renderBookingControls(); updateTicket(); })
      );

      timeChips.innerHTML = times
        .map((t) => `<button type="button" class="choice-chip ${t === state.time ? "active" : ""}" data-t="${t}">${t}</button>`)
        .join("");
      timeChips.querySelectorAll(".choice-chip").forEach((b) =>
        b.addEventListener("click", () => { state.time = b.dataset.t; renderBookingControls(); updateTicket(); })
      );

      zoneChips.innerHTML = D.seatZones
        .map(
          (z) => `
          <button type="button" class="zone-chip ${z.id === state.zoneId ? "active" : ""}" data-z="${z.id}">
            <img src="${z.image}" alt="${z.name}" />
            <strong>${z.name}</strong>
            <small>${z.desc}</small>
          </button>
        `
        )
        .join("");
      zoneChips.querySelectorAll(".zone-chip").forEach((b) =>
        b.addEventListener("click", () => { state.zoneId = b.dataset.z; renderBookingControls(); updateTicket(); })
      );
    }

    function updateTicket() {
      const zone = D.seatZones.find((z) => z.id === state.zoneId) || D.seatZones[0];
      document.getElementById("lbtDate").textContent = state.date;
      document.getElementById("lbtTime").textContent = state.time;
      document.getElementById("lbtZone").textContent = zone.name;
      document.getElementById("lbtGuests").textContent = `${state.guests} Guest${state.guests > 1 ? "s" : ""}`;
      document.getElementById("bookingZoneImg").src = zone.image;
      const nameVal = document.getElementById("guestName").value.trim();
      document.getElementById("lbtName").textContent = nameVal || "Walk-in Guest";
    }

    document.getElementById("guestsMinus").addEventListener("click", () => {
      state.guests = Math.max(1, state.guests - 1);
      document.getElementById("guestsCount").textContent = state.guests;
      updateTicket();
    });
    document.getElementById("guestsPlus").addEventListener("click", () => {
      state.guests = Math.min(20, state.guests + 1);
      document.getElementById("guestsCount").textContent = state.guests;
      updateTicket();
    });
    document.getElementById("guestName").addEventListener("input", updateTicket);

    document.getElementById("submitBookingBtn").addEventListener("click", () => {
      const name = document.getElementById("guestName").value.trim();
      const phone = document.getElementById("guestPhone").value.trim();
      const err = document.getElementById("bookingError");
      if (!name || !phone) {
        err.textContent = "Please enter your name and phone number to request a table.";
        return;
      }
      err.textContent = "";
      document.getElementById("liveBookingTicket").classList.add("stamped");
    });

    const modal = document.getElementById("venue3dModal");
    let modalZoneId = state.zoneId;
    const open3d = () => modal.classList.remove("hidden");
    const close3d = () => modal.classList.add("hidden");

    document.getElementById("open3dModalBtn").addEventListener("click", open3d);
    document.getElementById("wipeOpen3dBtn").addEventListener("click", open3d);
    document.getElementById("booking3dBtn").addEventListener("click", open3d);
    document.getElementById("close3dModalBtn").addEventListener("click", close3d);
    modal.addEventListener("click", (e) => { if (e.target === modal) close3d(); });

    modal.querySelectorAll(".seat-3d-node").forEach((node) => {
      node.addEventListener("click", () => {
        modalZoneId = node.dataset.zone;
        modal.querySelectorAll(".seat-3d-node").forEach((n) => n.classList.toggle("active", n === node));
        const z = D.seatZones.find((x) => x.id === modalZoneId);
        document.getElementById("modal3dSelection").innerHTML = `Selected: <strong>${z.name}</strong>`;
      });
    });

    document.getElementById("confirm3dSeatBtn").addEventListener("click", () => {
      state.zoneId = modalZoneId;
      renderBookingControls();
      updateTicket();
      close3d();
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });

    renderBookingControls();
    updateTicket();
  }

  initCartUI();
  initMarqueeAndStatus();
  initHeroTable();
  initSetTable();
  initCombos();
  initDiningStrips();
  initReelAndRibbon();
  initOffers();
  initMenuBook();
  initWipe();
  initNights();
  initBookingAndModal();
})();
