(function (global) {
  "use strict";

  const STORAGE_KEYS = {
    villas: "aura_villas_v2",
    users: "aura_users_v2",
    bookings: "aura_bookings_v2",
    reviews: "aura_reviews_v2",
    loggedUser: "aura_logged_user_v2",
    adminAuth: "aura_admin_auth_v2"
  };

  const DEFAULT_VILLAS = [
    {
      id: "ocean-breeze-villa",
      name: "Ocean Breeze Villa",
      location: "Candolim, Goa",
      category: "Beachfront",
      price: 18000,
      rating: 4.8,
      reviews: 250,
      bedrooms: 4,
      maxGuests: 12,
      amenities: ["Private Pool", "Sea-Facing Deck", "Sound System", "Caretaker", "Wi-Fi"],
      description:
        "A sunlit coastal estate steps from Candolim beach, featuring an open-plan living pavilion, teak loungers, and a private courtyard pool suited for intimate evening gatherings.",
      image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "luxury-pool-villa",
      name: "Luxury Pool Villa",
      location: "Lonavala, Maharashtra",
      category: "Poolside",
      price: 15500,
      rating: 4.7,
      reviews: 210,
      bedrooms: 4,
      maxGuests: 14,
      amenities: ["Heated Pool", "Garden Lawn", "BBQ Grill", "AC Rooms", "Parking"],
      description:
        "Set amidst misty Sahyadri hills, this contemporary glass-and-stone residence offers a heated lap pool, manicured lawn, and spacious veranda for weekend celebrations.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "night-party-house",
      name: "Night Party House",
      location: "Alibaug, Maharashtra",
      category: "Party Mansions",
      price: 22000,
      rating: 5.0,
      reviews: 450,
      bedrooms: 5,
      maxGuests: 20,
      amenities: ["Acoustic Lounge", "Poolside Bar", "Ambient Lighting", "Chef Kitchen", "24/7 Security"],
      description:
        "Purpose-built for private celebrations without noise curfews, with a sound-insulated indoor lounge, poolside bar counter, and five en-suite guest suites.",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "skyline-luxury-villa",
      name: "Skyline Luxury Villa",
      location: "Pawna Lake, Lonavala",
      category: "Hillside",
      price: 20000,
      rating: 4.9,
      reviews: 410,
      bedrooms: 5,
      maxGuests: 16,
      amenities: ["Infinity Edge Pool", "Rooftop Terrace", "Bonfire Pit", "AC Rooms", "Caretaker"],
      description:
        "Perched above Pawna valley with uninterrupted sunset views, a cantilevered infinity pool, and a sunken stone firepit for late-night conversations.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "palm-beach-house",
      name: "Palm Beach House",
      location: "Anjuna, Goa",
      category: "Beachfront",
      price: 16500,
      rating: 4.8,
      reviews: 290,
      bedrooms: 3,
      maxGuests: 10,
      amenities: ["Plunge Pool", "Palm Courtyard", "Outdoor Dining", "Wi-Fi", "Housekeeping"],
      description:
        "Shaded by coconut palms in North Goa, this breezy Portuguese-inspired home blends terracotta warmth with modern comforts and an alfresco dining pergola.",
      image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "moonlight-party-villa",
      name: "Moonlight Party Villa",
      location: "Karjat, Maharashtra",
      category: "Party Mansions",
      price: 25000,
      rating: 5.0,
      reviews: 510,
      bedrooms: 6,
      maxGuests: 24,
      amenities: ["Event Lawn", "DJ Console Ready", "Large Pool", "Gazebo", "24/7 Security"],
      description:
        "Expansive two-acre private estate tailored for milestone birthdays, pre-wedding cocktails, and corporate offsites with zero immediate neighbours.",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "royal-garden-villa",
      name: "Royal Garden Villa",
      location: "Udaipur, Rajasthan",
      category: "Hillside",
      price: 18500,
      rating: 4.7,
      reviews: 340,
      bedrooms: 4,
      maxGuests: 12,
      amenities: ["Courtyard Pool", "Heritage Sit-out", "Private Chef Option", "AC Rooms", "Parking"],
      description:
        "Aravalli-view retreat crafted in local sandstone with a tranquil central courtyard, arched verandas, and curated evening hospitality.",
      image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "sunset-pool-house",
      name: "Sunset Pool House",
      location: "Assagao, Goa",
      category: "Poolside",
      price: 21000,
      rating: 4.9,
      reviews: 470,
      bedrooms: 4,
      maxGuests: 14,
      amenities: ["Saltwater Pool", "Barbecue Deck", "Sound System", "Housekeeping", "Wi-Fi"],
      description:
        "Tucked into Assagao's quiet green lanes, featuring floor-to-ceiling teak glass doors that open directly onto a 40-foot saltwater pool.",
      image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "golden-palace-villa",
      name: "Golden Palace Villa",
      location: "Jaipur, Rajasthan",
      category: "Party Mansions",
      price: 30000,
      rating: 5.0,
      reviews: 620,
      bedrooms: 7,
      maxGuests: 28,
      amenities: ["Banquet Lawn", "Heated Pool", "Butler Service", "Sound System", "Valet Parking"],
      description:
        "Grand private residence with sweeping lawns, sandstone colonnades, and dedicated hospitality staff for unforgettable multi-day celebrations.",
      image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "night-club-villa",
      name: "Night Club Villa",
      location: "Vagator, Goa",
      category: "Party Mansions",
      price: 24500,
      rating: 4.8,
      reviews: 390,
      bedrooms: 5,
      maxGuests: 18,
      amenities: ["Club-Grade Audio", "Sunken Bar", "Poolside Deck", "24/7 Security", "AC Rooms"],
      description:
        "Designed for high-energy nights in North Goa, complete with a sunken pool bar, acoustic lounge, and five quiet bedrooms upstairs.",
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "elite-party-mansion",
      name: "Elite Party Mansion",
      location: "Alibaug, Maharashtra",
      category: "Poolside",
      price: 27000,
      rating: 5.0,
      reviews: 580,
      bedrooms: 6,
      maxGuests: 22,
      amenities: ["Private Pool", "Outdoor Lounge", "Chef Kitchen", "Caretaker", "Parking"],
      description:
        "Just a short speedboat ride from Mumbai, this modern coastal mansion pairs minimalist architecture with warm hospitality and expansive outdoor entertaining space.",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  const DEFAULT_USERS = [
    {
      id: "usr-101",
      name: "Aarav Mehta",
      email: "aarav@auranights.in",
      mobile: "9820411290",
      address: "Bandra West, Mumbai",
      password: "password123",
      avatar: ""
    },
    {
      id: "usr-102",
      name: "Riya Deshmukh",
      email: "riya@auranights.in",
      mobile: "9819204411",
      address: "Koregaon Park, Pune",
      password: "password123",
      avatar: ""
    }
  ];

  const DEFAULT_BOOKINGS = [
    {
      id: "bk-1001",
      userName: "Aarav Mehta",
      userEmail: "aarav@auranights.in",
      villaId: "night-party-house",
      villaName: "Night Party House",
      villaPrice: 22000,
      nights: 2,
      guests: 14,
      totalPrice: 44000,
      bookingDate: "2026-12-24",
      status: "Confirmed",
      createdAt: "2026-12-10T10:30:00.000Z"
    },
    {
      id: "bk-1002",
      userName: "Riya Deshmukh",
      userEmail: "riya@auranights.in",
      villaId: "ocean-breeze-villa",
      villaName: "Ocean Breeze Villa",
      villaPrice: 18000,
      nights: 3,
      guests: 8,
      totalPrice: 54000,
      bookingDate: "2026-12-30",
      status: "Pending",
      createdAt: "2026-12-12T15:45:00.000Z"
    }
  ];

  const DEFAULT_REVIEWS = [
    {
      id: "rev-1",
      villaId: "night-party-house",
      villaName: "Night Party House",
      author: "Siddharth Kulkarni",
      rating: 5,
      comment: "Hosted my 30th birthday here for 18 friends. The acoustic lounge meant we could play music comfortably past midnight while the caretaker handled everything smoothly.",
      date: "2026-11-18"
    },
    {
      id: "rev-2",
      villaId: "ocean-breeze-villa",
      villaName: "Ocean Breeze Villa",
      author: "Neha Kapoor",
      rating: 5,
      comment: "Clean linen, spotless pool, and literally a 4-minute walk to Candolim. Looked even better in person than in the photos.",
      date: "2026-11-29"
    },
    {
      id: "rev-3",
      villaId: "skyline-luxury-villa",
      villaName: "Skyline Luxury Villa",
      author: "Rohan Joshi",
      rating: 5,
      comment: "The valley sunset from the infinity deck is unbeatable. Our group of 12 had plenty of space and zero hassles at check-in.",
      date: "2026-12-04"
    }
  ];

  function readList(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        localStorage.setItem(key, JSON.stringify(fallback));
        return JSON.parse(JSON.stringify(fallback));
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : JSON.parse(JSON.stringify(fallback));
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function writeList(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  function formatINR(amount) {
    const num = Number(amount);
    if (!Number.isFinite(num)) return String(amount || "0");
    return "₹" + num.toLocaleString("en-IN");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function slugId(prefix) {
    return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
  }

  const AuraStore = {
    STORAGE_KEYS,
    formatINR,
    escapeHtml,

    getVillas() {
      return readList(STORAGE_KEYS.villas, DEFAULT_VILLAS);
    },

    getVillaById(id) {
      return this.getVillas().find((v) => String(v.id) === String(id)) || null;
    },

    addVilla(villaData) {
      const villas = this.getVillas();
      const newVilla = {
        id: slugId("villa"),
        name: String(villaData.name || "").trim(),
        location: String(villaData.location || "Goa, India").trim(),
        category: String(villaData.category || "Poolside").trim(),
        price: Number(villaData.price) || 15000,
        rating: Number(villaData.rating) || 4.8,
        reviews: Number(villaData.reviews) || 0,
        bedrooms: Number(villaData.bedrooms) || 4,
        maxGuests: Number(villaData.maxGuests) || 12,
        amenities: Array.isArray(villaData.amenities) && villaData.amenities.length
          ? villaData.amenities
          : ["Private Pool", "AC Rooms", "Sound System", "Caretaker"],
        description: String(villaData.description || "Private luxury villa curated for memorable gatherings and weekend escapes.").trim(),
        image: String(villaData.image || "").trim()
      };
      villas.unshift(newVilla);
      writeList(STORAGE_KEYS.villas, villas);
      return newVilla;
    },

    updateVilla(id, patch) {
      const villas = this.getVillas();
      const idx = villas.findIndex((v) => String(v.id) === String(id));
      if (idx === -1) return null;
      villas[idx] = { ...villas[idx], ...patch, id: villas[idx].id };
      writeList(STORAGE_KEYS.villas, villas);
      return villas[idx];
    },

    deleteVilla(id) {
      const villas = this.getVillas().filter((v) => String(v.id) !== String(id));
      writeList(STORAGE_KEYS.villas, villas);
      return true;
    },

    getUsers() {
      return readList(STORAGE_KEYS.users, DEFAULT_USERS);
    },

    registerUser(userData) {
      const users = this.getUsers();
      const email = String(userData.email || "").trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === email)) {
        return { ok: false, error: "An account with this email already exists." };
      }
      const newUser = {
        id: slugId("usr"),
        name: String(userData.name || "").trim(),
        email,
        mobile: String(userData.mobile || "").trim(),
        address: String(userData.address || "").trim(),
        password: String(userData.password || ""),
        avatar: String(userData.avatar || "")
      };
      users.push(newUser);
      writeList(STORAGE_KEYS.users, users);
      return { ok: true, user: newUser };
    },

    authenticateUser(email, password) {
      const normalized = String(email || "").trim().toLowerCase();
      const users = this.getUsers();
      return (
        users.find((u) => u.email.toLowerCase() === normalized && u.password === password) || null
      );
    },

    getLoggedUser() {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.loggedUser);
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    },

    setLoggedUser(user) {
      if (!user) {
        localStorage.removeItem(STORAGE_KEYS.loggedUser);
        return;
      }
      const safeUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        mobile: user.mobile || "",
        address: user.address || "",
        avatar: user.avatar || ""
      };
      localStorage.setItem(STORAGE_KEYS.loggedUser, JSON.stringify(safeUser));
    },

    logoutUser() {
      localStorage.removeItem(STORAGE_KEYS.loggedUser);
    },

    getBookings() {
      return readList(STORAGE_KEYS.bookings, DEFAULT_BOOKINGS);
    },

    getUserBookings(email) {
      const normalized = String(email || "").trim().toLowerCase();
      return this.getBookings().filter((b) => String(b.userEmail || "").toLowerCase() === normalized);
    },

    isVillaBooked(villaId, bookingDate) {
      return this.getBookings().some(
        (b) =>
          String(b.villaId) === String(villaId) &&
          b.bookingDate === bookingDate &&
          b.status !== "Cancelled"
      );
    },

    createBooking(bookingData) {
      const bookings = this.getBookings();
      if (this.isVillaBooked(bookingData.villaId, bookingData.bookingDate)) {
        return { ok: false, error: "This villa is already reserved for the selected date." };
      }
      const nights = Math.max(1, Number(bookingData.nights) || 1);
      const nightly = Number(bookingData.villaPrice) || 0;
      const newBooking = {
        id: slugId("bk"),
        userName: bookingData.userName,
        userEmail: bookingData.userEmail,
        villaId: bookingData.villaId,
        villaName: bookingData.villaName,
        villaPrice: nightly,
        nights,
        guests: Math.max(1, Number(bookingData.guests) || 2),
        totalPrice: nightly * nights,
        bookingDate: bookingData.bookingDate,
        status: "Confirmed",
        createdAt: new Date().toISOString()
      };
      bookings.unshift(newBooking);
      writeList(STORAGE_KEYS.bookings, bookings);
      return { ok: true, booking: newBooking };
    },

    updateBookingStatus(id, status) {
      const bookings = this.getBookings();
      const idx = bookings.findIndex((b) => String(b.id) === String(id));
      if (idx === -1) return null;
      bookings[idx].status = status;
      writeList(STORAGE_KEYS.bookings, bookings);
      return bookings[idx];
    },

    getReviews(villaId) {
      const all = readList(STORAGE_KEYS.reviews, DEFAULT_REVIEWS);
      if (!villaId) return all;
      return all.filter((r) => String(r.villaId) === String(villaId));
    },

    addReview(reviewData) {
      const reviews = this.getReviews();
      const newReview = {
        id: slugId("rev"),
        villaId: reviewData.villaId,
        villaName: reviewData.villaName,
        author: String(reviewData.author || "Guest").trim(),
        rating: Math.min(5, Math.max(1, Number(reviewData.rating) || 5)),
        comment: String(reviewData.comment || "").trim(),
        date: new Date().toISOString().slice(0, 10)
      };
      reviews.unshift(newReview);
      writeList(STORAGE_KEYS.reviews, reviews);

      const villa = this.getVillaById(reviewData.villaId);
      if (villa) {
        this.updateVilla(villa.id, { reviews: (Number(villa.reviews) || 0) + 1 });
      }
      return newReview;
    }
  };

  global.AuraStore = AuraStore;
})(window);
