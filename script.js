/**
 * RentEasy — script.js
 * Handles: listings data, search & filter, modals, forms, toast
 */

/* =============================================
   1. LISTINGS DATA
   ============================================= */
const listings = [
  {
    id: 1,
    title: "Spacious 2 BHK Apartment",
    loc: "Vijay Nagar, Indore",
    type: "apartment",
    bhk: "2 BHK",
    area: 950,
    price: 14000,
    furnished: true,
    badge: "new",
    emoji: "🏢",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80",
    tags: ["Lift", "24/7 Water", "Parking"],
  },
  {
    id: 2,
    title: "Premium 3 BHK Villa",
    loc: "Scheme 54, Indore",
    type: "villa",
    bhk: "3 BHK",
    area: 1800,
    price: 35000,
    furnished: true,
    badge: "hot",
    emoji: "🏡",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80",
    tags: ["Garden", "Modular Kitchen", "CCTV"],
  },
  {
    id: 3,
    title: "Cozy Studio Apartment",
    loc: "AB Road, Indore",
    type: "studio",
    bhk: "Studio",
    area: 420,
    price: 8500,
    furnished: true,
    badge: "deal",
    emoji: "🏠",
    img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80",
    tags: ["AC", "WiFi Ready", "Power Backup"],
  },
  {
    id: 4,
    title: "Modern 2 BHK Flat",
    loc: "Palasia, Indore",
    type: "apartment",
    bhk: "2 BHK",
    area: 1050,
    price: 18000,
    furnished: false,
    badge: "",
    emoji: "🏗",
    img: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80",
    tags: ["Gym", "Swimming Pool", "Security"],
  },
  {
    id: 5,
    title: "Luxury Penthouse",
    loc: "South Tukoganj, Indore",
    type: "penthouse",
    bhk: "4+ BHK",
    area: 3200,
    price: 75000,
    furnished: true,
    badge: "hot",
    emoji: "🏙",
    img: "https://images.unsplash.com/photo-1582063289852-62e3ba2747f8?w=600&q=80",
    tags: ["Terrace", "Smart Home", "Club House"],
  },
  {
    id: 6,
    title: "Affordable 1 BHK",
    loc: "Rajendra Nagar, Indore",
    type: "apartment",
    bhk: "1 BHK",
    area: 550,
    price: 7000,
    furnished: false,
    badge: "new",
    emoji: "🏘",
    img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80",
    tags: ["Near Metro", "Market Nearby"],
  },
  {
    id: 7,
    title: "Independent 3 BHK House",
    loc: "Nipania, Indore",
    type: "villa",
    bhk: "3 BHK",
    area: 2100,
    price: 28000,
    furnished: false,
    badge: "",
    emoji: "🏚",
    img: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=600&q=80",
    tags: ["Large Yard", "2 Parking", "Borewell"],
  },
  {
    id: 8,
    title: "Furnished Studio Near IT Park",
    loc: "Manglia, Indore",
    type: "studio",
    bhk: "Studio",
    area: 380,
    price: 9500,
    furnished: true,
    badge: "deal",
    emoji: "🏬",
    img: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600&q=80",
    tags: ["WiFi", "AC", "Housekeeping"],
  },
];

/* =============================================
   2. STATE
   ============================================= */
let activeFilter = "all";

/* =============================================
   3. RENDER LISTINGS
   ============================================= */
function renderGrid(data) {
  const grid = document.getElementById("listingsGrid");

  if (!data.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>No properties found</h3>
        <p>Try adjusting your search or filters to see more results.</p>
      </div>`;
    return;
  }

  grid.innerHTML = data
    .map((p) => {
      const badgeHTML = p.badge
        ? `<span class="badge badge-${p.badge}">${getBadgeLabel(p.badge)}</span>`
        : "";

      const tagsHTML = p.tags
        .slice(0, 3)
        .map((t) => `<span class="tag">${t}</span>`)
        .join("");

      const furnishedLabel = p.furnished ? "✅ Furnished" : "🪑 Unfurnished";
      const formattedPrice = p.price.toLocaleString("en-IN");

      return `
        <article class="card" onclick="openModal(${p.id}, 'contact')" role="button" tabindex="0"
          aria-label="${p.title} — ₹${formattedPrice} per month">
          <div class="card-img">
            <img
              src="${p.img}"
              alt="${p.title}"
              loading="lazy"
              onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
            />
            <div class="card-img-placeholder" style="display:none">${p.emoji}</div>
            ${badgeHTML}
          </div>
          <div class="card-body">
            <div class="card-title">${p.title}</div>
            <div class="card-loc">
              <span class="pin-icon"></span>
              ${p.loc}
            </div>
            <div class="card-details">
              <span class="card-detail">🛏 ${p.bhk}</span>
              <span class="card-detail">📐 ${p.area} sq.ft</span>
              <span class="card-detail">${furnishedLabel}</span>
            </div>
            <div class="tags">${tagsHTML}</div>
            <div class="card-footer">
              <div class="price">₹${formattedPrice}<span>/month</span></div>
              <button class="contact-btn"
                onclick="event.stopPropagation(); openModal(${p.id}, 'contact')">
                Contact
              </button>
            </div>
          </div>
        </article>`;
    })
    .join("");

  /* Allow keyboard activation */
  grid.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") card.click();
    });
  });
}

function getBadgeLabel(badge) {
  const labels = { new: "New", hot: "🔥 Hot", deal: "Best Deal" };
  return labels[badge] || badge;
}

/* =============================================
   4. SEARCH & FILTER
   ============================================= */
function applySearch() {
  const q       = document.getElementById("searchInput").value.toLowerCase().trim();
  const type    = document.getElementById("filterType").value.toLowerCase();
  const bhk     = document.getElementById("filterBhk").value;

  const filtered = listings.filter((p) => {
    const matchQ       = !q || (p.title + " " + p.loc).toLowerCase().includes(q);
    const matchType    = !type || p.type === type;
    const matchBhk     = !bhk  || p.bhk === bhk;
    const matchFilter  =
      activeFilter === "all"
        ? true
        : activeFilter === "furnished"
        ? p.furnished
        : p.type === activeFilter;

    return matchQ && matchType && matchBhk && matchFilter;
  });

  renderGrid(filtered);
}

function setFilter(el, val) {
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
  activeFilter = val;
  applySearch();
}

function resetFilters() {
  activeFilter = "all";
  document.getElementById("searchInput").value = "";
  document.getElementById("filterType").value  = "";
  document.getElementById("filterBhk").value   = "";
  document.querySelectorAll(".filter-btn").forEach((b, i) => {
    b.classList.toggle("active", i === 0);
  });
  renderGrid(listings);
}

/* =============================================
   5. MODAL — CONTACT & LIST PROPERTY
   ============================================= */
function openModal(id, mode) {
  const overlay = document.getElementById("modalOverlay");
  const body    = document.getElementById("modalBody");
  const title   = document.getElementById("modalTitle");

  if (mode === "list") {
    title.textContent = "List your property";
    body.innerHTML = `
      <div class="form-group">
        <label for="listTitle">Property title</label>
        <input type="text" id="listTitle" placeholder="e.g. 2 BHK Apartment in Vijay Nagar" />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="listType">Property type</label>
          <select id="listType">
            <option value="">Select type</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Studio</option>
            <option>Penthouse</option>
            <option>Independent house</option>
          </select>
        </div>
        <div class="form-group">
          <label for="listBhk">BHK</label>
          <select id="listBhk">
            <option value="">Select BHK</option>
            <option>Studio</option>
            <option>1 BHK</option>
            <option>2 BHK</option>
            <option>3 BHK</option>
            <option>4+ BHK</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label for="listLoc">Location / Locality</label>
        <input type="text" id="listLoc" placeholder="e.g. Vijay Nagar, Indore" />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="listRent">Monthly rent (&#8377;)</label>
          <input type="number" id="listRent" placeholder="e.g. 15000" min="0" />
        </div>
        <div class="form-group">
          <label for="listArea">Area (sq.ft)</label>
          <input type="number" id="listArea" placeholder="e.g. 1000" min="0" />
        </div>
      </div>
      <div class="form-group">
        <label for="listDesc">Description</label>
        <textarea id="listDesc" placeholder="Tell tenants about amenities, nearby landmarks, rules..."></textarea>
      </div>
      <div class="form-group">
        <label for="listPhone">Your phone number</label>
        <input type="tel" id="listPhone" placeholder="+91 9XXXXXXXXX" />
      </div>
      <button class="btn-submit" onclick="submitForm('listing')">Submit listing</button>`;
  } else {
    const p = listings.find((x) => x.id === id);
    title.textContent = "Contact landlord";
    body.innerHTML = `
      <div class="modal-prop-summary">
        <img src="${p.img}" alt="${p.title}" class="modal-prop-img"
          onerror="this.style.display='none'" />
        <strong>${p.title}</strong>
        <span>${p.bhk} &middot; ${p.loc} &middot; ${p.area} sq.ft</span><br/>
        <span class="modal-prop-price">&#8377;${p.price.toLocaleString("en-IN")}/month</span>
      </div>
      <div class="form-group">
        <label for="contName">Your full name</label>
        <input type="text" id="contName" placeholder="e.g. Rahul Sharma" />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="contPhone">Phone number</label>
          <input type="tel" id="contPhone" placeholder="+91 9XXXXXXXXX" />
        </div>
        <div class="form-group">
          <label for="contDate">Preferred move-in</label>
          <input type="date" id="contDate" />
        </div>
      </div>
      <div class="form-group">
        <label for="contMsg">Message (optional)</label>
        <textarea id="contMsg" placeholder="I'm interested in this property and would like to schedule a visit..."></textarea>
      </div>
      <button class="btn-submit" onclick="submitForm('contact')">Send enquiry</button>`;
  }

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

function submitForm(type) {
  closeModal();
  const msg =
    type === "listing"
      ? "Listing submitted! We will review and publish it within 24 hours."
      : "Enquiry sent! The landlord will contact you shortly.";
  showToast(msg);
}

/* =============================================
   6. TOAST NOTIFICATION
   ============================================= */
let toastTimer = null;

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3800);
}

/* =============================================
   7. HAMBURGER MENU
   ============================================= */
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

/* Close nav when a nav link is clicked on mobile */
document.getElementById("navLinks").addEventListener("click", (e) => {
  if (e.target.tagName === "A" || e.target.tagName === "BUTTON") {
    if (window.innerWidth <= 768) {
      document.getElementById("navLinks").classList.remove("open");
    }
  }
});

/* =============================================
   8. CLOSE MODAL ON OVERLAY CLICK / ESC KEY
   ============================================= */
document.getElementById("modalOverlay").addEventListener("click", function (e) {
  if (e.target === this) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

/* =============================================
   9. SEARCH: ENTER KEY TRIGGER
   ============================================= */
document.getElementById("searchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") applySearch();
});

/* =============================================
   10. FILTER BUTTONS: EVENT DELEGATION
   ============================================= */
document.getElementById("filterBtns").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (btn) setFilter(btn, btn.dataset.filter);
});

/* =============================================
   11. INIT
   ============================================= */
renderGrid(listings);
