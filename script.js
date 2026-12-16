(function () {
  "use strict";

  const FALLBACK_IMG =
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop";

  let state = {
    search: "",
    category: "All",
    minGuests: 0,
    sort: "recommended",
    selectedVilla: null
  };

  /* -------------------- TOASTS -------------------- */
  function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const icon =
      type === "success"
        ? "fa-circle-check"
        : type === "error"
        ? "fa-circle-exclamation"
        : "fa-circle-info";
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${AuraStore.escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  }

  /* -------------------- MOBILE DRAWER -------------------- */
  const drawer = document.getElementById("mobileDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const menuBtn = document.getElementById("menuBtn");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");

  function openDrawer() {
    drawer.classList.add("active");
    drawerBackdrop.classList.add("active");
  }

  function closeDrawer() {
    drawer.classList.remove("active");
    drawerBackdrop.classList.remove("active");
  }

  window.closeDrawer = closeDrawer;

  if (menuBtn) menuBtn.addEventListener("click", openDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);
  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  /* -------------------- VILLAS RENDER & FILTER -------------------- */
  function getFilteredVillas() {
    let list = AuraStore.getVillas().slice();

    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      list = list.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          (v.location && v.location.toLowerCase().includes(q)) ||
          (v.category && v.category.toLowerCase().includes(q))
      );
    }

    if (state.category !== "All") {
      list = list.filter((v) => v.category === state.category);
    }

    if (state.minGuests > 0) {
      list = list.filter((v) => Number(v.maxGuests) >= state.minGuests);
    }

    if (state.sort === "price-asc") {
      list.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (state.sort === "price-desc") {
      list.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (state.sort === "rating-desc") {
      list.sort((a, b) => Number(b.rating) - Number(a.rating));
    }

    return list;
  }

  const TOUR_GALLERY = {
    interiors: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop"
    ],
    bedrooms: [
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1000&auto=format&fit=crop"
    ],
    pools: [
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1000&auto=format&fit=crop"
    ]
  };

  function getVillaTour(villa, idx = 0) {
    if (Array.isArray(villa.tour) && villa.tour.length) return villa.tour;
    const all = AuraStore.getVillas();
    const canonicalIdx = all.findIndex((item) => String(item.id) === String(villa.id));
    const slot = canonicalIdx >= 0 ? canonicalIdx : Math.abs(idx);
    return [
      { label: "Exterior", url: villa.image || FALLBACK_IMG },
      { label: "Inside Lounge", url: TOUR_GALLERY.interiors[slot % TOUR_GALLERY.interiors.length] },
      { label: "Master Bedroom", url: TOUR_GALLERY.bedrooms[slot % TOUR_GALLERY.bedrooms.length] },
      { label: "Poolside", url: TOUR_GALLERY.pools[slot % TOUR_GALLERY.pools.length] }
    ];
  }

  function attachVillaTourListeners() {
    document.querySelectorAll(".villa-card").forEach((card) => {
      const slides = card.querySelectorAll(".tour-slide");
      const labelEl = card.querySelector(".tour-label");
      const fillEl = card.querySelector(".tour-progress-fill");
      if (!slides.length) return;

      let timer = null;
      let step = 0;

      function showStep(idx) {
        slides.forEach((s, i) => s.classList.toggle("active", i === idx));
        const activeSlide = slides[idx];
        if (labelEl && activeSlide) labelEl.textContent = activeSlide.dataset.label || "Tour";
        if (fillEl) fillEl.style.width = `${((idx + 1) / slides.length) * 100}%`;
      }

      function startTour() {
        if (timer) return;
        // Hydrate lazy tour images on first hover
        slides.forEach((s) => {
          if (!s.src && s.dataset.src) s.src = s.dataset.src;
        });
        card.classList.add("tour-active");
        step = 1; // Start immediately with Inside Lounge so hover feels instant
        showStep(step);
        timer = setInterval(() => {
          step = (step + 1) % slides.length;
          showStep(step);
        }, 1500);
      }

      function stopTour() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        card.classList.remove("tour-active");
        if (labelEl) labelEl.textContent = "Hover for Tour";
        if (fillEl) fillEl.style.width = "25%";
        slides.forEach((s, i) => s.classList.toggle("active", i === 0));
      }

      card.addEventListener("mouseenter", startTour);
      card.addEventListener("mouseleave", stopTour);
    });
  }

  function renderVillas() {
    const grid = document.getElementById("productGrid");
    const countEl = document.getElementById("resultsCount");
    const villas = getFilteredVillas();

    if (countEl) {
      countEl.textContent =
        villas.length === 1 ? "1 Estate Available" : `${villas.length} Estates Available`;
    }

    if (!villas.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No matching villas found</h3>
          <p>Try clearing your location filter or selecting a different estate style.</p>
          <button type="button" class="btn btn-outline" onclick="resetFilters()">Reset All Filters</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = villas
      .map((v, idx) => {
        const name = AuraStore.escapeHtml(v.name);
        const loc = AuraStore.escapeHtml(v.location || "India");
        const cat = AuraStore.escapeHtml(v.category || "Private Villa");
        const img = AuraStore.escapeHtml(v.image || FALLBACK_IMG);
        const rating = Number(v.rating || 4.8).toFixed(1);
        const price = AuraStore.formatINR(v.price);
        const tour = getVillaTour(v, idx);

        const slidesHtml = tour
          .map(
            (stop, sIdx) =>
              `<img class="tour-slide ${sIdx === 0 ? "active" : ""}" data-src="${AuraStore.escapeHtml(stop.url)}" data-label="${AuraStore.escapeHtml(stop.label)}" alt="${name} — ${AuraStore.escapeHtml(stop.label)}" />`
          )
          .join("");

        return `
          <article class="villa-card">
            <div class="villa-media">
              <img src="${img}" alt="${name}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
              <div class="villa-tour-layer">${slidesHtml}</div>
              <span class="villa-cat-tag">${cat}</span>
              <span class="villa-rating-tag"><i class="fa-solid fa-star"></i> ${rating}</span>
              <div class="tour-hud"><span class="tour-dot"></span><span class="tour-label">Hover for Tour</span></div>
              <div class="tour-progress-track"><div class="tour-progress-fill"></div></div>
            </div>
            <div class="villa-body">
              <p class="villa-location">${loc}</p>
              <h3>${name}</h3>
              <p class="villa-specs">${v.bedrooms || 4} Bedrooms · Up to ${v.maxGuests || 12} Guests · ${v.reviews || 0} Reviews</p>
              <div class="villa-footer">
                <div class="villa-price">
                  <strong>${price}</strong>
                  <span>/ night</span>
                </div>
                <button type="button" class="btn btn-primary" onclick="bookNow('${AuraStore.escapeHtml(v.id)}')">
                  View &amp; Book
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    attachVillaTourListeners();
  }

  window.resetFilters = function () {
    state.search = "";
    state.category = "All";
    state.minGuests = 0;
    state.sort = "recommended";
    document.getElementById("searchInput").value = "";
    document.getElementById("heroCategory").value = "All";
    document.getElementById("heroGuests").value = "0";
    document.getElementById("sortSelect").value = "recommended";
    syncCategoryPills();
    renderVillas();
  };

  window.quickFilterLocation = function (loc) {
    state.search = loc;
    document.getElementById("searchInput").value = loc;
    renderVillas();
  };

  function syncCategoryPills() {
    document.querySelectorAll("#categoryPills .pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.category === state.category);
    });
  }

  document.getElementById("categoryPills").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    state.category = btn.dataset.category;
    document.getElementById("heroCategory").value = state.category;
    syncCategoryPills();
    renderVillas();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderVillas();
  });

  document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.search = document.getElementById("searchInput").value;
    state.category = document.getElementById("heroCategory").value;
    state.minGuests = Number(document.getElementById("heroGuests").value) || 0;
    syncCategoryPills();
    renderVillas();
    document.getElementById("villas").scrollIntoView({ behavior: "smooth" });
  });

  /* -------------------- BOOKING MODAL -------------------- */
  const bookingModal = document.getElementById("bookingPopup");
  const bookingNightsEl = document.getElementById("bookingNights");
  const bookingGuestsEl = document.getElementById("bookingGuests");
  const bookingDateEl = document.getElementById("bookingDate");

  function updatePriceBreakdown() {
    const villa = state.selectedVilla;
    if (!villa) return;
    const nights = Math.max(1, Number(bookingNightsEl.value) || 1);
    const total = Number(villa.price) * nights;
    document.getElementById("breakdownLabel").textContent = `${AuraStore.formatINR(villa.price)} × ${nights} ${nights === 1 ? "night" : "nights"}`;
    document.getElementById("breakdownSubtotal").textContent = AuraStore.formatINR(total);
    document.getElementById("breakdownTotal").textContent = AuraStore.formatINR(total);
  }

  bookingNightsEl.addEventListener("change", updatePriceBreakdown);

  window.bookNow = function (villaId) {
    const villa = AuraStore.getVillaById(villaId);
    if (!villa) {
      showToast("Selected villa could not be found.", "error");
      return;
    }

    state.selectedVilla = villa;
    document.getElementById("bookingError").textContent = "";

    const imgEl = document.getElementById("modalVillaImage");
    imgEl.src = villa.image || FALLBACK_IMG;
    imgEl.alt = villa.name;

    const tourStrip = document.getElementById("modalVillaTourStrip");
    if (tourStrip) {
      const tourStops = getVillaTour(villa, 0);
      tourStrip.innerHTML = tourStops
        .map(
          (stop, i) => `
          <button type="button" class="modal-tour-thumb ${i === 0 ? "active" : ""}" data-url="${AuraStore.escapeHtml(stop.url)}">
            <img src="${AuraStore.escapeHtml(stop.url)}" alt="${AuraStore.escapeHtml(stop.label)}" />
            <span>${AuraStore.escapeHtml(stop.label)}</span>
          </button>
        `
        )
        .join("");

      tourStrip.querySelectorAll(".modal-tour-thumb").forEach((btn) => {
        btn.addEventListener("click", () => {
          imgEl.src = btn.dataset.url;
          tourStrip.querySelectorAll(".modal-tour-thumb").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
        });
      });
    }
    document.getElementById("modalVillaCategory").textContent = villa.category || "Private Villa";
    document.getElementById("modalVillaLocation").textContent = villa.location || "India";
    document.getElementById("modalVillaTitle").textContent = villa.name;
    document.getElementById("modalVillaSpecs").textContent = `${villa.bedrooms || 4} Bedrooms · Up to ${villa.maxGuests || 12} Guests · ★ ${Number(villa.rating || 4.8).toFixed(1)} (${villa.reviews || 0} reviews)`;
    document.getElementById("modalVillaDesc").textContent = villa.description || "";
    document.getElementById("modalVillaPrice").textContent = AuraStore.formatINR(villa.price);

    const amenitiesWrap = document.getElementById("modalVillaAmenities");
    amenitiesWrap.innerHTML = (villa.amenities || [])
      .map((item) => `<span class="amenity-chip">${AuraStore.escapeHtml(item)}</span>`)
      .join("");

    const today = new Date().toISOString().split("T")[0];
    bookingDateEl.min = today;
    if (!bookingDateEl.value || bookingDateEl.value < today) {
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
      bookingDateEl.value = tomorrow;
    }

    bookingGuestsEl.max = villa.maxGuests || 30;
    bookingGuestsEl.value = Math.min(8, villa.maxGuests || 8);

    updatePriceBreakdown();
    bookingModal.classList.add("open");
  };

  window.closeBookingPopup = function () {
    bookingModal.classList.remove("open");
  };

  document.getElementById("bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const errorEl = document.getElementById("bookingError");
    errorEl.textContent = "";

    const user = AuraStore.getLoggedUser();
    if (!user) {
      closeBookingPopup();
      showToast("Please sign in to complete your reservation.", "info");
      openLogin();
      return;
    }

    const villa = state.selectedVilla;
    const date = bookingDateEl.value;
    const nights = Number(bookingNightsEl.value) || 1;
    const guests = Number(bookingGuestsEl.value) || 2;

    if (!date) {
      errorEl.textContent = "Please choose a check-in date.";
      return;
    }
    if (guests > (villa.maxGuests || 30)) {
      errorEl.textContent = `This estate accommodates up to ${villa.maxGuests} guests.`;
      return;
    }

    const res = AuraStore.createBooking({
      userName: user.name,
      userEmail: user.email,
      villaId: villa.id,
      villaName: villa.name,
      villaPrice: villa.price,
      nights,
      guests,
      bookingDate: date
    });

    if (!res.ok) {
      errorEl.textContent = res.error;
      return;
    }

    closeBookingPopup();
    renderUserBookings();
    showToast(`Reservation confirmed for ${villa.name}!`, "success");
    document.getElementById("bookings").scrollIntoView({ behavior: "smooth" });
  });

  /* -------------------- USER BOOKINGS -------------------- */
  function renderUserBookings() {
    const container = document.getElementById("userBookingsContainer");
    const user = AuraStore.getLoggedUser();

    if (!user) {
      container.innerHTML = `
        <div class="bookings-signin-box">
          <h3>Sign in to view your reservations</h3>
          <p>Keep track of your upcoming villa stays, dates, and guest counts in one place.</p>
          <button type="button" class="btn btn-primary" onclick="openLogin()">Sign In</button>
        </div>
      `;
      return;
    }

    const bookings = AuraStore.getUserBookings(user.email);
    if (!bookings.length) {
      container.innerHTML = `
        <div class="bookings-signin-box">
          <h3>No reservations yet</h3>
          <p>Explore our curated villas above to reserve your next weekend gathering.</p>
          <a href="#villas" class="btn btn-outline">Browse Villas</a>
        </div>
      `;
      return;
    }

    container.innerHTML = bookings
      .map((b) => {
        const statusClass =
          b.status === "Confirmed"
            ? "status-confirmed"
            : b.status === "Cancelled"
            ? "status-cancelled"
            : "status-pending";
        const canCancel = b.status !== "Cancelled";
        return `
          <div class="booking-item-card">
            <div class="booking-item-main">
              <h3>${AuraStore.escapeHtml(b.villaName)}</h3>
              <div class="booking-meta">
                <span><i class="fa-regular fa-calendar"></i> Check-in: ${AuraStore.escapeHtml(b.bookingDate)}</span>
                <span><i class="fa-regular fa-moon"></i> ${b.nights || 1} ${(b.nights || 1) === 1 ? "night" : "nights"}</span>
                <span><i class="fa-solid fa-user-group"></i> ${b.guests || 2} guests</span>
                <span><strong>${AuraStore.formatINR(b.totalPrice || b.villaPrice)}</strong></span>
              </div>
            </div>
            <div class="booking-item-right">
              <span class="status-badge ${statusClass}">${AuraStore.escapeHtml(b.status || "Confirmed")}</span>
              ${
                canCancel
                  ? `<button type="button" class="btn btn-outline" onclick="cancelUserBooking('${AuraStore.escapeHtml(b.id)}')">Cancel</button>`
                  : ""
              }
            </div>
          </div>
        `;
      })
      .join("");
  }

  window.cancelUserBooking = function (bookingId) {
    AuraStore.updateBookingStatus(bookingId, "Cancelled");
    renderUserBookings();
    showToast("Reservation cancelled.", "info");
  };

  /* -------------------- REVIEWS -------------------- */
  function populateReviewVillaSelect() {
    const select = document.getElementById("reviewVillaSelect");
    if (!select) return;
    const villas = AuraStore.getVillas();
    select.innerHTML = villas
      .map((v) => `<option value="${AuraStore.escapeHtml(v.id)}">${AuraStore.escapeHtml(v.name)}</option>`)
      .join("");
  }

  function renderReviews() {
    const grid = document.getElementById("reviewsGrid");
    const reviews = AuraStore.getReviews();

    grid.innerHTML = reviews
      .slice(0, 6)
      .map((r) => {
        const stars = "★".repeat(Math.round(r.rating || 5)) + "☆".repeat(5 - Math.round(r.rating || 5));
        return `
          <article class="review-card">
            <div class="review-top">
              <span class="review-villa-name">${AuraStore.escapeHtml(r.villaName)}</span>
              <span class="review-stars" aria-label="${r.rating} out of 5 stars">${stars}</span>
            </div>
            <p class="review-comment">"${AuraStore.escapeHtml(r.comment)}"</p>
            <p class="review-author">— ${AuraStore.escapeHtml(r.author)} · ${AuraStore.escapeHtml(r.date)}</p>
          </article>
        `;
      })
      .join("");
  }

  document.getElementById("reviewForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const errorEl = document.getElementById("reviewError");
    errorEl.textContent = "";

    const user = AuraStore.getLoggedUser();
    if (!user) {
      errorEl.textContent = "Please sign in to publish a review.";
      openLogin();
      return;
    }

    const villaId = document.getElementById("reviewVillaSelect").value;
    const villa = AuraStore.getVillaById(villaId);
    const rating = Number(document.getElementById("reviewRating").value);
    const comment = document.getElementById("reviewComment").value.trim();

    if (comment.length < 10) {
      errorEl.textContent = "Please write at least 10 characters about your stay.";
      return;
    }

    AuraStore.addReview({
      villaId,
      villaName: villa ? villa.name : "Aura Nights Villa",
      author: user.name,
      rating,
      comment
    });

    document.getElementById("reviewComment").value = "";
    renderReviews();
    renderVillas();
    showToast("Thank you! Your review has been published.", "success");
  });

  /* -------------------- AUTH & PROFILE -------------------- */
  const signupModal = document.getElementById("signupPopup");
  const loginModal = document.getElementById("loginPopup");
  const profileModal = document.getElementById("profilePopup");

  window.openSignup = function () {
    document.getElementById("signupError").textContent = "";
    signupModal.classList.add("open");
  };
  window.closeSignup = function () {
    signupModal.classList.remove("open");
  };

  window.openLogin = function () {
    document.getElementById("loginError").textContent = "";
    loginModal.classList.add("open");
  };
  window.closeLogin = function () {
    loginModal.classList.remove("open");
  };

  window.openProfile = function () {
    const user = AuraStore.getLoggedUser();
    if (!user) {
      openLogin();
      return;
    }
    const initials = (user.name || "G")
      .split(" ")
      .map((s) => s[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const avatarEl = document.getElementById("profileAvatar");
    avatarEl.innerHTML = user.avatar
      ? `<img src="${AuraStore.escapeHtml(user.avatar)}" alt="${AuraStore.escapeHtml(user.name)}" />`
      : AuraStore.escapeHtml(initials);

    document.getElementById("profileName").textContent = user.name;
    document.getElementById("profileData").innerHTML = `
      <div class="profile-detail-row"><span>Email</span><strong>${AuraStore.escapeHtml(user.email)}</strong></div>
      <div class="profile-detail-row"><span>Mobile</span><strong>${AuraStore.escapeHtml(user.mobile || "Not provided")}</strong></div>
      <div class="profile-detail-row"><span>Location</span><strong>${AuraStore.escapeHtml(user.address || "Not provided")}</strong></div>
    `;
    profileModal.classList.add("open");
  };

  window.closeProfile = function () {
    profileModal.classList.remove("open");
  };

  window.logoutUser = function () {
    AuraStore.logoutUser();
    closeProfile();
    syncHeaderAuth();
    renderUserBookings();
    showToast("You have been signed out.", "info");
  };

  function readImageAsDataUrl(file) {
    return new Promise((resolve) => {
      if (!file) return resolve("");
      const reader = new FileReader();
      reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
      reader.onerror = () => resolve("");
      reader.readAsDataURL(file);
    });
  }

  document.getElementById("signupForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errorEl = document.getElementById("signupError");
    errorEl.textContent = "";

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const mobile = document.getElementById("signupMobile").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const address = document.getElementById("signupAddress").value.trim();
    const imageFile = document.getElementById("signupImage").files[0];

    if (name.length < 2) {
      errorEl.textContent = "Please enter your full name.";
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      errorEl.textContent = "Please enter a valid email address.";
      return;
    }
    if (mobile.length < 10) {
      errorEl.textContent = "Please enter a valid 10-digit mobile number.";
      return;
    }
    if (password.length < 6) {
      errorEl.textContent = "Password must be at least 6 characters.";
      return;
    }
    if (password !== confirmPassword) {
      errorEl.textContent = "Passwords do not match.";
      return;
    }

    const avatar = await readImageAsDataUrl(imageFile);
    const res = AuraStore.registerUser({ name, email, mobile, password, address, avatar });

    if (!res.ok) {
      errorEl.textContent = res.error;
      return;
    }

    AuraStore.setLoggedUser(res.user);
    e.target.reset();
    closeSignup();
    syncHeaderAuth();
    renderUserBookings();
    showToast(`Welcome to Aura Nights, ${res.user.name}!`, "success");
  });

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const errorEl = document.getElementById("loginError");
    errorEl.textContent = "";

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const user = AuraStore.authenticateUser(email, password);
    if (!user) {
      errorEl.textContent = "Invalid email or password.";
      return;
    }

    AuraStore.setLoggedUser(user);
    e.target.reset();
    closeLogin();
    syncHeaderAuth();
    renderUserBookings();
    showToast(`Signed in as ${user.name}`, "success");
  });

  function syncHeaderAuth() {
    const actions = document.getElementById("headerActions");
    const drawerAuth = document.getElementById("drawerAuthArea");
    const user = AuraStore.getLoggedUser();

    if (user) {
      const initials = (user.name || "G")
        .split(" ")
        .map((s) => s[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
      const avatarHtml = user.avatar
        ? `<img src="${AuraStore.escapeHtml(user.avatar)}" alt="" />`
        : AuraStore.escapeHtml(initials);

      actions.innerHTML = `
        <button type="button" class="user-pill" onclick="openProfile()">
          <span class="user-avatar-sm">${avatarHtml}</span>
          <span>${AuraStore.escapeHtml(user.name.split(" ")[0])}</span>
        </button>
      `;
      if (drawerAuth) {
        drawerAuth.innerHTML = `
          <button type="button" class="btn btn-outline btn-full" onclick="openProfile(); closeDrawer();">My Profile</button>
          <button type="button" class="btn btn-danger btn-full" onclick="logoutUser(); closeDrawer();">Sign Out</button>
        `;
      }
    } else {
      actions.innerHTML = `
        <button type="button" class="btn btn-ghost" onclick="openLogin()">Sign In</button>
        <button type="button" class="btn btn-primary" onclick="openSignup()">Create Account</button>
      `;
      if (drawerAuth) {
        drawerAuth.innerHTML = `
          <button type="button" class="btn btn-outline btn-full" onclick="openLogin(); closeDrawer();">Sign In</button>
          <button type="button" class="btn btn-primary btn-full" onclick="openSignup(); closeDrawer();">Create Account</button>
        `;
      }
    }
  }

  /* Close modals on backdrop click or Escape */
  [bookingModal, signupModal, loginModal, profileModal].forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      [bookingModal, signupModal, loginModal, profileModal].forEach((m) => m.classList.remove("open"));
      closeDrawer();
    }
  });

  /* -------------------- INTRO REVEAL -------------------- */
  function runIntroReveal() {
    const overlay = document.getElementById("introOverlay");
    const skipBtn = document.getElementById("introSkipBtn");
    if (!overlay) {
      document.body.classList.add("intro-done");
      return;
    }

    let dismissed = false;
    function dismissIntro() {
      if (dismissed) return;
      dismissed = true;
      overlay.classList.add("is-hidden");
      document.body.classList.add("intro-done");
      setTimeout(() => {
        overlay.remove();
      }, 1450);
    }

    if (skipBtn) {
      skipBtn.addEventListener("click", dismissIntro);
    }

    setTimeout(dismissIntro, 5400);
  }

  /* -------------------- INIT -------------------- */
  document.getElementById("footerYear").textContent = new Date().getFullYear();
  runIntroReveal();
  syncHeaderAuth();
  renderVillas();
  populateReviewVillaSelect();
  renderReviews();
  renderUserBookings();
})();
