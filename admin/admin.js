(function () {
  "use strict";

  const ADMIN_EMAIL = "pv@gmail.com";
  const ADMIN_PASS = "pv24";
  const FALLBACK_IMG =
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop";

  let categoryChart = null;
  let statusChart = null;
  let pendingDeleteId = null;

  function showToast(message, type = "info") {
    const container = document.getElementById("adminToastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  /* -------------------- AUTH -------------------- */
  function enterDashboard() {
    document.getElementById("adminLogin").style.display = "none";
    document.getElementById("dashboard").classList.add("active");
    refreshAll();
  }

  if (sessionStorage.getItem(AuraStore.STORAGE_KEYS.adminAuth) === "true") {
    enterDashboard();
  }

  document.getElementById("adminLoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("adminEmail").value.trim().toLowerCase();
    const password = document.getElementById("adminPassword").value;
    const errorEl = document.getElementById("adminLoginError");

    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      errorEl.textContent = "";
      sessionStorage.setItem(AuraStore.STORAGE_KEYS.adminAuth, "true");
      enterDashboard();
      showToast("Signed in to Estate Console.", "success");
    } else {
      errorEl.textContent = "Invalid admin email or password.";
    }
  });

  window.logoutAdmin = function () {
    sessionStorage.removeItem(AuraStore.STORAGE_KEYS.adminAuth);
    location.reload();
  };

  /* -------------------- NAVIGATION -------------------- */
  const SECTION_TITLES = {
    overview: "Overview",
    villas: "Manage Villas",
    bookings: "All Reservations",
    users: "Registered Guests",
    reviews: "Guest Reviews"
  };

  window.showSection = function (sectionKey, btn) {
    document.querySelectorAll(".panel-section").forEach((s) => s.classList.remove("active"));
    const target = document.getElementById(`section-${sectionKey}`);
    if (target) target.classList.add("active");

    document.getElementById("sectionHeading").textContent = SECTION_TITLES[sectionKey] || "Dashboard";

    document.querySelectorAll(".sidebar-nav .nav-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.section === sectionKey);
    });

    if (btn) {
      document.getElementById("adminSidebar").classList.remove("active");
    }
  };

  window.toggleSidebar = function () {
    document.getElementById("adminSidebar").classList.toggle("active");
  };

  /* -------------------- RENDER DATA -------------------- */
  function refreshAll() {
    const villas = AuraStore.getVillas();
    const bookings = AuraStore.getBookings();
    const users = AuraStore.getUsers();
    const reviews = AuraStore.getReviews();

    // KPIs
    document.getElementById("villasCount").textContent = villas.length;
    document.getElementById("ordersCount").textContent = bookings.length;
    document.getElementById("usersCount").textContent = users.length;

    const confirmedRev = bookings
      .filter((b) => b.status !== "Cancelled")
      .reduce((sum, b) => sum + (Number(b.totalPrice) || Number(b.villaPrice) || 0), 0);
    document.getElementById("revenueTotal").textContent = AuraStore.formatINR(confirmedRev);

    renderRecentBookings(bookings);
    renderVillasTable(villas);
    renderBookingsTable(bookings);
    renderUsersTable(users);
    renderReviewsTable(reviews);
    renderCharts(villas, bookings);
  }

  function renderRecentBookings(bookings) {
    const tbody = document.getElementById("recentBookingsBody");
    if (!bookings.length) {
      tbody.innerHTML = `<tr><td colspan="5">No reservations recorded yet.</td></tr>`;
      return;
    }

    tbody.innerHTML = bookings
      .slice(0, 5)
      .map((b) => {
        const cls =
          b.status === "Confirmed"
            ? "status-confirmed"
            : b.status === "Cancelled"
            ? "status-cancelled"
            : "status-pending";
        return `
          <tr>
            <td><strong>${AuraStore.escapeHtml(b.userName)}</strong></td>
            <td>${AuraStore.escapeHtml(b.villaName)}</td>
            <td>${AuraStore.escapeHtml(b.bookingDate)}</td>
            <td>${AuraStore.formatINR(b.totalPrice || b.villaPrice)}</td>
            <td><span class="status-badge ${cls}">${AuraStore.escapeHtml(b.status || "Confirmed")}</span></td>
          </tr>
        `;
      })
      .join("");
  }

  function renderVillasTable(villas) {
    const tbody = document.getElementById("villaData");
    tbody.innerHTML = villas
      .map(
        (v) => `
      <tr>
        <td>
          <div class="villa-cell">
            <img class="villa-thumb" src="${AuraStore.escapeHtml(v.image || FALLBACK_IMG)}" alt="${AuraStore.escapeHtml(v.name)}" onerror="this.src='${FALLBACK_IMG}'" />
            <div>
              <strong>${AuraStore.escapeHtml(v.name)}</strong>
              <div class="muted">${v.bedrooms || 4} Bed · ${v.maxGuests || 12} Guests</div>
            </div>
          </div>
        </td>
        <td>${AuraStore.escapeHtml(v.location || "India")}</td>
        <td>${AuraStore.escapeHtml(v.category || "Poolside")}</td>
        <td><strong>${AuraStore.formatINR(v.price)}</strong></td>
        <td>★ ${Number(v.rating || 4.8).toFixed(1)} (${v.reviews || 0})</td>
        <td>
          <div class="action-row">
            <button type="button" class="btn btn-outline btn-sm" onclick="openVillaModal('${AuraStore.escapeHtml(v.id)}')">Edit</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="askDeleteVilla('${AuraStore.escapeHtml(v.id)}', '${AuraStore.escapeHtml(v.name)}')">Remove</button>
          </div>
        </td>
      </tr>
    `
      )
      .join("");
  }

  function renderBookingsTable(bookings) {
    const tbody = document.getElementById("bookingData");
    if (!bookings.length) {
      tbody.innerHTML = `<tr><td colspan="7">No reservations yet.</td></tr>`;
      return;
    }

    tbody.innerHTML = bookings
      .map(
        (b) => `
      <tr>
        <td><strong>${AuraStore.escapeHtml(b.userName)}</strong></td>
        <td>${AuraStore.escapeHtml(b.userEmail)}</td>
        <td>${AuraStore.escapeHtml(b.villaName)}</td>
        <td>${AuraStore.escapeHtml(b.bookingDate)}</td>
        <td>${b.nights || 1} nights · ${b.guests || 2} guests</td>
        <td><strong>${AuraStore.formatINR(b.totalPrice || b.villaPrice)}</strong></td>
        <td>
          <select class="status-select" onchange="changeBookingStatus('${AuraStore.escapeHtml(b.id)}', this.value)">
            <option value="Confirmed" ${b.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
            <option value="Pending" ${b.status === "Pending" ? "selected" : ""}>Pending</option>
            <option value="Cancelled" ${b.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
          </select>
        </td>
      </tr>
    `
      )
      .join("");
  }

  window.changeBookingStatus = function (id, status) {
    AuraStore.updateBookingStatus(id, status);
    refreshAll();
    showToast(`Booking marked as ${status}.`, "success");
  };

  function renderUsersTable(users) {
    const tbody = document.getElementById("usersData");
    tbody.innerHTML = users
      .map(
        (u, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${AuraStore.escapeHtml(u.name)}</strong></td>
        <td>${AuraStore.escapeHtml(u.email)}</td>
        <td>${AuraStore.escapeHtml(u.mobile || "—")}</td>
        <td>${AuraStore.escapeHtml(u.address || "—")}</td>
      </tr>
    `
      )
      .join("");
  }

  function renderReviewsTable(reviews) {
    const tbody = document.getElementById("reviewsData");
    if (!reviews.length) {
      tbody.innerHTML = `<tr><td colspan="5">No reviews submitted yet.</td></tr>`;
      return;
    }
    tbody.innerHTML = reviews
      .map(
        (r) => `
      <tr>
        <td><strong>${AuraStore.escapeHtml(r.villaName)}</strong></td>
        <td>${AuraStore.escapeHtml(r.author)}</td>
        <td>★ ${Number(r.rating).toFixed(1)}</td>
        <td>${AuraStore.escapeHtml(r.comment)}</td>
        <td>${AuraStore.escapeHtml(r.date)}</td>
      </tr>
    `
      )
      .join("");
  }

  /* -------------------- CHARTS -------------------- */
  function renderCharts(villas, bookings) {
    const categories = ["Beachfront", "Poolside", "Hillside", "Party Mansions"];
    const catCounts = categories.map(
      (cat) => villas.filter((v) => v.category === cat).length
    );

    if (categoryChart) categoryChart.destroy();
    categoryChart = new Chart(document.getElementById("categoryChart"), {
      type: "bar",
      data: {
        labels: categories,
        datasets: [
          {
            label: "Properties",
            data: catCounts,
            backgroundColor: ["#9a3412", "#1c1917", "#78716c", "#b45309"],
            borderRadius: 6
          }
        ]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
      }
    });

    const statuses = ["Confirmed", "Pending", "Cancelled"];
    const statusCounts = statuses.map(
      (s) => bookings.filter((b) => (b.status || "Confirmed") === s).length
    );

    if (statusChart) statusChart.destroy();
    statusChart = new Chart(document.getElementById("statusChart"), {
      type: "doughnut",
      data: {
        labels: statuses,
        datasets: [
          {
            data: statusCounts,
            backgroundColor: ["#15803d", "#d97706", "#b91c1c"],
            borderWidth: 0
          }
        ]
      },
      options: {
        cutout: "65%",
        plugins: { legend: { position: "bottom" } }
      }
    });
  }

  /* -------------------- VILLA ADD / EDIT / DELETE -------------------- */
  const villaModal = document.getElementById("villaModal");
  const deleteModal = document.getElementById("deleteModal");

  window.openVillaModal = function (villaId) {
    document.getElementById("villaFormError").textContent = "";
    const form = document.getElementById("villaForm");
    form.reset();

    if (villaId) {
      const v = AuraStore.getVillaById(villaId);
      if (!v) return;
      document.getElementById("villaModalTitle").textContent = "Edit Villa";
      document.getElementById("editVillaId").value = v.id;
      document.getElementById("villaName").value = v.name;
      document.getElementById("villaLocation").value = v.location || "";
      document.getElementById("villaCategory").value = v.category || "Poolside";
      document.getElementById("villaPrice").value = v.price;
      document.getElementById("villaBedrooms").value = v.bedrooms || 4;
      document.getElementById("villaGuests").value = v.maxGuests || 12;
      document.getElementById("villaRating").value = v.rating || 4.8;
      document.getElementById("villaReviews").value = v.reviews || 0;
      document.getElementById("villaImage").value = v.image || "";
      document.getElementById("villaDesc").value = v.description || "";
    } else {
      document.getElementById("villaModalTitle").textContent = "Add New Villa";
      document.getElementById("editVillaId").value = "";
    }

    villaModal.classList.add("open");
  };

  window.closeVillaModal = function () {
    villaModal.classList.remove("open");
  };

  document.getElementById("villaForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("editVillaId").value;
    const payload = {
      name: document.getElementById("villaName").value.trim(),
      location: document.getElementById("villaLocation").value.trim(),
      category: document.getElementById("villaCategory").value,
      price: Number(document.getElementById("villaPrice").value),
      bedrooms: Number(document.getElementById("villaBedrooms").value),
      maxGuests: Number(document.getElementById("villaGuests").value),
      rating: Number(document.getElementById("villaRating").value),
      reviews: Number(document.getElementById("villaReviews").value),
      image: document.getElementById("villaImage").value.trim(),
      description: document.getElementById("villaDesc").value.trim()
    };

    if (!payload.name || !payload.location || !payload.image || payload.price <= 0) {
      document.getElementById("villaFormError").textContent = "Please complete all required villa fields.";
      return;
    }

    if (editId) {
      AuraStore.updateVilla(editId, payload);
      showToast("Villa updated successfully.", "success");
    } else {
      AuraStore.addVilla(payload);
      showToast("New villa added to catalog.", "success");
    }

    closeVillaModal();
    refreshAll();
  });

  window.askDeleteVilla = function (id, name) {
    pendingDeleteId = id;
    document.getElementById("deleteModalText").textContent = `Are you sure you want to remove "${name}" from the catalog?`;
    deleteModal.classList.add("open");
  };

  window.closeDeleteModal = function () {
    pendingDeleteId = null;
    deleteModal.classList.remove("open");
  };

  document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
    if (!pendingDeleteId) return;
    AuraStore.deleteVilla(pendingDeleteId);
    closeDeleteModal();
    refreshAll();
    showToast("Villa removed from catalog.", "info");
  });

  /* Refresh if user books on main tab and switches back */
  window.addEventListener("storage", refreshAll);
})();
