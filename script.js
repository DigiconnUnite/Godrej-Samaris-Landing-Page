const MASTER_PLAN_AMENITIES = [
    { id: 1, name: "Main Entry", zone: "Arrival & Clubhouses" },
    { id: 2, name: "Clubhouse Entry", zone: "Arrival & Clubhouses" },
    { id: 3, name: "Clubhouse Drop-off", zone: "Arrival & Clubhouses" },
    { id: 4, name: "Swimming Pool", zone: "Aquatic & Social" },
    { id: 5, name: "Kid's Pool", zone: "Aquatic & Social" },
    { id: 6, name: "Celebration Lawn", zone: "Greens & Leisure" },
    { id: 7, name: "Feature Pavilion", zone: "Aquatic & Social" },
    { id: 8, name: "Multi Sports Court", zone: "Sports & Wellness" },
    { id: 9, name: "Topiary Garden", zone: "Greens & Leisure" },
    { id: 10, name: "Seating Court", zone: "Greens & Leisure" },
    { id: 11, name: "Yoga Garden", zone: "Sports & Wellness" },
    { id: 12, name: "Pets Park", zone: "Greens & Leisure" },
    { id: 13, name: "Cricket Practice Pitch", zone: "Sports & Wellness" },
    { id: 14, name: "Senior Citizen Area", zone: "Greens & Leisure" },
    { id: 15, name: "Game Area", zone: "Sports & Wellness" },
    { id: 16, name: "Outdoor Gym", zone: "Sports & Wellness" },
    { id: 17, name: "Kid's Play", zone: "Greens & Leisure" },
    { id: 18, name: "Garden Pavilion", zone: "Greens & Leisure" },
    { id: 19, name: "Seating Alcove", zone: "Greens & Leisure" },
    { id: 20, name: "Alfresco Seating", zone: "Aquatic & Social" },
    { id: 21, name: "Water Feature", zone: "Aquatic & Social" },
    { id: 22, name: "Sunken Court", zone: "Aquatic & Social" },
    { id: 23, name: "Entrance Feature Wall", zone: "Arrival & Clubhouses" },
    { id: 24, name: "Co-working Space", zone: "Arrival & Clubhouses" },
    { id: 25, name: "Nature Trail", zone: "Greens & Leisure" },
];

const GALLERY_SLIDES = [{
        id: "master-plan",
        title: "Master Layout Plan",
        subtitle: "7.413 Acres · ~80% Open Greens · 25 Planned Destinations",
        description: "Complete 29,999.46 sq. m. IGBC Platinum estate featuring 5 high-rise towers (G+36/37), ~1 Lakh sq. ft. Cosmos & Confluence clubhouses, central vehicle-free greens, and a continuous Nature Trail.",
        image: "./images/master-plan-full.webp",
        legendNumbers: [1, 2, 3, 4, 5, 6, 8, 11, 13, 16, 17, 25],
    },
    {
        id: "pool-confluence",
        title: "Confluence Club & Pool Deck",
        subtitle: "Club 02 Wellness · L'Occitane Spa & Pilates",
        description: "Resort-scale infinity-edge Swimming Pool and Kid’s Pool anchored by Confluence Wellness Club featuring L’Occitane Spa, Sarah Tendulkar’s Pilates Studio, Sunken Courts, and Alfresco decks.",
        image: "./images/pool-courtyard.webp",
        legendNumbers: [4, 5, 6, 7, 18, 20, 21, 22, 24],
    },
    {
        id: "sports-arena",
        title: "Active Sports Zone",
        subtitle: "Multi Sports Court & Cricket Practice Pitch",
        description: "Dedicated Multi Sports Court surrounded by shaded Seating Courts, alongside a full-length Cricket Practice Pitch along the northern green belt.",
        image: "./images/sports-court.webp",
        legendNumbers: [6, 7, 8, 9, 10, 12, 13, 14],
    },
    {
        id: "botanical-greens",
        title: "Yoga, Topiary & Celebration Lawns",
        subtitle: "Japanese Zen Central Landscaped Sanctuary",
        description: "Serene 4.5–5.5 acre central greens designed by Cooper Hills linking the Celebration Lawn and Feature Pavilion to Yoga Gardens, sculpted Topiary Courts, and shaded Pavilions.",
        image: "./images/gardens-yoga.webp",
        legendNumbers: [6, 7, 9, 10, 11, 18, 19],
    },
    {
        id: "cosmos-arrival",
        title: "Cosmos Club & Grand Arrival",
        subtitle: "Club 01 · Warren Tricomi Salon & Taj Dining",
        description: "Grand Main Entry with triple-height lobbies, private drop-offs serving Cosmos Social Club, Warren Tricomi Salon, Taj Fine Dining Restaurant, and private residential lift foyers.",
        image: "./images/cosmos-arrival.webp",
        legendNumbers: [1, 2, 3, 4, 5, 21, 22, 23],
    },
    {
        id: "leisure-trail",
        title: "Outdoor Gym, Kids Play & Nature Trail",
        subtitle: "Every Generation Covered",
        description: "Dedicated Outdoor Gym, interactive Kid’s Play zone, indoor billiards/game rooms, Pets Park, Senior Citizen Area, and perimeter Nature Trail woven through dense tree canopies.",
        image: "./images/leisure-trail.webp",
        legendNumbers: [11, 12, 14, 15, 16, 17, 18, 19, 25],
    },
    {
        id: "central-courtyard",
        title: "Central Podium Vista",
        subtitle: "Vehicle-Free Club-to-Garden Panorama",
        description: "Panoramic central axis bridging active play courts, Co-working gardens, Celebration Lawn, and Confluence Wellness Club without surface vehicular traffic.",
        image: "./images/amenities-banner.webp",
        legendNumbers: [4, 5, 6, 7, 8, 9, 11, 20, 21, 22, 24],
    },
];

const UNIT_PLANS = [{
        id: "t4-3bhk-g1",
        bhk: "3 BHK",
        tower: "Fortune (T4)",
        variant: "Grandeur-1",
        floors: "1st to 34th Floors",
        superSqft: "2,984 sq. ft.",
        priceFrom: "₹9.69 Cr* Onwards",
        carpetSqm: "152.93 sqm",
        exclusiveSqm: "34.23 sqm",
        image: "./images/plan-3bhk-fortune-g1.webp",
        note: "3 BHK + Utility · Expansive 7'6\" deck balcony",
    },
    {
        id: "t4-3bhk-g2",
        bhk: "3 BHK",
        tower: "Fortune (T4)",
        variant: "Grandeur-2",
        floors: "2nd–16th, 18th–25th, 27th–33rd",
        superSqft: "2,960 sq. ft.",
        priceFrom: "₹9.58 Cr* Onwards",
        carpetSqm: "152.19 sqm",
        exclusiveSqm: "33.96 sqm",
        image: "./images/plan-3bhk-fortune-g2.webp",
        note: "3 BHK + Utility · Walk-in wardrobes & utility suite",
    },
    {
        id: "t4-3bhk-l2a",
        bhk: "3 BHK",
        tower: "Fortune (T4)",
        variant: "Type-2A (+ Study)",
        floors: "1st to 5th Floors",
        superSqft: "3,350+ sq. ft.",
        priceFrom: "₹10.50 Cr* Onwards",
        carpetSqm: "200.01 sqm",
        exclusiveSqm: "38.21 sqm",
        image: "./images/plan-3bhk-fortune-l2a.webp",
        note: "Dedicated study, puja & wrap-around terrace deck",
    },
    {
        id: "t5-3bhk-g3",
        bhk: "3 BHK",
        tower: "Fate (T5)",
        variant: "Grandeur-3",
        floors: "1st to 34th Floors",
        superSqft: "2,935 sq. ft.",
        priceFrom: "₹9.39 Cr* Onwards",
        carpetSqm: "148.55 sqm",
        exclusiveSqm: "35.17 sqm",
        image: "./images/plan-3bhk-fate-g3.webp",
        note: "3 BHK + Utility · Corner light-filled orientation",
    },
    {
        id: "t5-3bhk-g4",
        bhk: "3 BHK",
        tower: "Fate (T5)",
        variant: "Grandeur-4",
        floors: "2nd–16th, 18th–25th, 27th–33rd",
        superSqft: "2,980 sq. ft.",
        priceFrom: "₹9.65 Cr* Onwards",
        carpetSqm: "153.35 sqm",
        exclusiveSqm: "33.83 sqm",
        image: "./images/plan-3bhk-fate-g4.webp",
        note: "Private foyer & generous living-dining layout",
    },
    {
        id: "t5-3bhk-l3a",
        bhk: "3 BHK",
        tower: "Fate (T5)",
        variant: "Type-3A (+ Study)",
        floors: "1st to 5th Floors",
        superSqft: "3,380+ sq. ft.",
        priceFrom: "₹10.65 Cr* Onwards",
        carpetSqm: "202.56 sqm",
        exclusiveSqm: "38.55 sqm",
        image: "./images/plan-3bhk-fate-l3a.webp",
        note: "Dedicated study & oversized garden-facing deck",
    },
    {
        id: "t4-4bhk-l1",
        bhk: "4 BHK",
        tower: "Fortune (T4)",
        variant: "Type-1",
        floors: "1st to 34th Floors",
        superSqft: "3,750 sq. ft.",
        priceFrom: "₹12.10 Cr* Onwards",
        carpetSqm: "194.57 sqm",
        exclusiveSqm: "42.91 sqm",
        image: "./images/plan-4bhk-fortune-l1.webp",
        note: "4 BHK + Utility · 27'4\" living-dining + puja & store",
    },
    {
        id: "t4-4bhk-l2",
        bhk: "4 BHK",
        tower: "Fortune (T4)",
        variant: "Type-2",
        floors: "6th to 34th Floors",
        superSqft: "3,735 sq. ft.",
        priceFrom: "₹11.95 Cr* Onwards",
        carpetSqm: "192.44 sqm",
        exclusiveSqm: "44.91 sqm",
        image: "./images/plan-4bhk-fortune-l2.webp",
        note: "4 BHK + Utility · Wrap-around dual-aspect balconies",
    },
    {
        id: "t5-4bhk-l3",
        bhk: "4 BHK",
        tower: "Fate (T5)",
        variant: "Type-3",
        floors: "6th to 34th Floors",
        superSqft: "3,750 sq. ft.",
        priceFrom: "₹12.15 Cr* Onwards",
        carpetSqm: "193.47 sqm",
        exclusiveSqm: "45.37 sqm",
        image: "./images/plan-4bhk-fate-l3.webp",
        note: "Expansive exclusive balcony zones & park vistas",
    },
    {
        id: "t5-4bhk-l4",
        bhk: "4 BHK",
        tower: "Fate (T5)",
        variant: "Type-4",
        floors: "1st to 34th Floors",
        superSqft: "3,723 sq. ft.",
        priceFrom: "₹11.80 Cr* Onwards",
        carpetSqm: "192.31 sqm",
        exclusiveSqm: "45.22 sqm",
        image: "./images/plan-4bhk-fate-l4.webp",
        note: "Private utility, store & puja suite · 4 / core",
    },
];

const $ = (s) => document.querySelector(s);

/* Header shadow + mobile menu */
const hd = $("#hd");
const nv = $("#nv");
const bg = $("#bg");

const updateHeaderScroll = () => hd.classList.toggle("sc", window.scrollY > 20);
updateHeaderScroll();
window.addEventListener("scroll", updateHeaderScroll, { passive: true });

bg.onclick = () => {
    const open = nv.classList.toggle("open");
    bg.setAttribute("aria-expanded", String(open));
    hd.classList.toggle("menu-open", open);
};

nv.querySelectorAll("a").forEach((a) => {
    a.onclick = () => {
        nv.classList.remove("open");
        bg.setAttribute("aria-expanded", "false");
        hd.classList.remove("menu-open");
    };
});

document.addEventListener("click", (event) => {
    if (!nv.classList.contains("open")) return;
    if (hd.contains(event.target)) return;
    nv.classList.remove("open");
    bg.setAttribute("aria-expanded", "false");
    hd.classList.remove("menu-open");
});

document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !nv.classList.contains("open")) return;
    nv.classList.remove("open");
    bg.setAttribute("aria-expanded", "false");
    hd.classList.remove("menu-open");
    bg.focus();
});

/* Scroll-spy */
const navLinks = [...nv.querySelectorAll("a")].filter((a) => !a.closest(".mobile-menu-cta"));
const navSections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));

window.addEventListener("resize", () => {
    if (window.innerWidth > 940 && nv.classList.contains("open")) {
        nv.classList.remove("open");
        bg.setAttribute("aria-expanded", "false");
        hd.classList.remove("menu-open");
    }
});

const spy = () => {
    let idx = -1;
    const threshold = window.innerHeight * 0.4;
    navSections.forEach((el, k) => {
        if (el && el.getBoundingClientRect().top <= threshold) idx = k;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        idx = navSections.length - 1;
    }
    navLinks.forEach((a, k) => {
        a.classList.toggle("on", k === idx);
        if (k === idx) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
    });
};
spy();
window.addEventListener("scroll", spy, { passive: true });
window.addEventListener("resize", spy);

/* Section reveal observer */
const io = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 }
);
document.querySelectorAll(".rv").forEach((el) => io.observe(el));

/* Fitted hero display wordmark */
const big = $(".big");
const bs = big.firstElementChild;
const fit = () => {
    big.style.fontSize = "100px";
    const k = big.clientWidth / bs.offsetWidth;
    big.style.fontSize = Math.min(100 * k * 0.995, 162) + "px";
};
fit();
window.addEventListener("resize", fit);
if (document.fonts) document.fonts.ready.then(fit);

/* Lead form validation */
const form = $("#lead-form");
const formStatus = form.querySelector(".ms");
const thankYouDialog = $("#thank-you-dialog");

const scrollToBookForm = (presetInterest, presetMessage) => {
    if (presetInterest) $("#lead-form-Interest").value = presetInterest;
    if (presetMessage) $("#lead-form-Message").value = presetMessage;
    const bookCard = $("#book");
    bookCard.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => $("#lead-form-Name").focus({ preventScroll: true }), 400);
};

/* Mid-page consultation form, shown once per page view. */
const scrollPopup = $("#scroll-popup");
if (scrollPopup) {
    const popupFormHost = $("#scroll-popup-form-host");
    const bookingCard = $("#book");
    const bookingCardParent = bookingCard.parentNode;
    const bookingCardNextSibling = bookingCard.nextSibling;
    let bookingCardMoved = false;
    const restoreBookingCard = () => {
        if (!bookingCardMoved) return;
        const nextSibling = bookingCardNextSibling && bookingCardNextSibling.parentNode === bookingCardParent ?
            bookingCardNextSibling :
            null;
        bookingCardParent.insertBefore(bookingCard, nextSibling);
        bookingCardMoved = false;
    };

    let popupAlreadyShown = false;
    const checkScrollForPopup = () => {
        if (popupAlreadyShown || scrollPopup.open) return;
        const scrollRoot = document.scrollingElement || document.documentElement;
        const maxScroll = Math.max(0, scrollRoot.scrollHeight - window.innerHeight);
        const scrollTop = Math.max(window.scrollY, scrollRoot.scrollTop, document.body.scrollTop);
        const triggerDistance = Math.min(maxScroll, Math.max(360, maxScroll * 0.42));
        if (maxScroll <= 0 || scrollTop < triggerDistance) return;

        popupAlreadyShown = true;
        window.removeEventListener("scroll", checkScrollForPopup);
        window.removeEventListener("resize", checkScrollForPopup);
        popupFormHost.append(bookingCard);
        bookingCardMoved = true;
        scrollPopup.showModal();
    };

    window.addEventListener("scroll", checkScrollForPopup, { passive: true });
    window.addEventListener("resize", checkScrollForPopup);
    checkScrollForPopup();

    $("#scroll-popup-close").addEventListener("click", () => scrollPopup.close());
    scrollPopup.addEventListener("close", restoreBookingCard);
    scrollPopup.addEventListener("click", (event) => {
        if (event.target === scrollPopup) scrollPopup.close();
    });
}

document.querySelectorAll("[data-req-interest]").forEach((btn) => {
    btn.addEventListener("click", () => {
        scrollToBookForm(
            btn.getAttribute("data-req-interest") || "",
            btn.getAttribute("data-req-msg") || ""
        );
    });
});

form.onsubmit = async(e) => {
    e.preventDefault();
    const ok =
        $("#lead-form-Name").value.trim() &&
        /^[0-9+\s-]{8,15}$/.test($("#lead-form-Phone").value.trim()) &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#lead-form-Email").value.trim()) &&
        $("#lead-form-Interest").value;

    if (!ok) {
        formStatus.textContent =
            "Please enter your name, a valid phone number and email, and your interest.";
        return;
    }

    if (window.location.protocol === "file:") {
        formStatus.textContent =
            "Please open the website through its server to submit your enquiry (localhost for testing or godrejsamaris.space when live).";
        return;
    }

    const submitButton = form.querySelector('[type="submit"]');
    submitButton.disabled = true;
    formStatus.textContent = "Submitting your enquiry...";

    const lead = {
        name: $("#lead-form-Name").value.trim(),
        phone: $("#lead-form-Phone").value.trim(),
        email: $("#lead-form-Email").value.trim(),
        interest: $("#lead-form-Interest").value,
        message: $("#lead-form-Message").value.trim(),
        consent: true,
        website: $("#lead-form-Website").value.trim(),
        pageUrl: window.location.href,
        source: "Tata Project website",
    };

    try {
        const response = await fetch("api/leads.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(lead),
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            throw new Error(result.error || "Lead submission failed.");
        }
        form.reset();
        formStatus.textContent = "";
        if (scrollPopup && scrollPopup.open) scrollPopup.close();
        thankYouDialog.showModal();
    } catch (error) {
        formStatus.textContent =
            "We could not submit your enquiry. Please try again or call us.";
    } finally {
        submitButton.disabled = false;
    }
};

$("#close-thank-you").addEventListener("click", () => thankYouDialog.close());
thankYouDialog.addEventListener("click", (event) => {
    if (event.target === thankYouDialog) thankYouDialog.close();
});

document.querySelectorAll(".policy-link, .ct-disclosure-link").forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        const legalDialog = document.querySelector(link.getAttribute("href"));
        if (legalDialog instanceof HTMLDialogElement && !legalDialog.open) {
            legalDialog.showModal();
        }
    });
});

document.querySelectorAll(".legal-dialog").forEach((dialog) => {
    dialog.querySelector("[data-close-legal]").addEventListener("click", () => {
        dialog.close();
    });
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });
});

/* ========================================================
   AMENITIES GALLERY POPUP
   ======================================================== */
const galleryModal = $("#amenitiesGalleryModal");
const galGalleryView = $("#galGalleryView");
const galLegendView = $("#galLegendView");
const galLegendToggle = $("#galLegendToggle");
const galMainImg = $("#galMainImg");
const galCounter = $("#galCounter");
const galSubtitle = $("#galSubtitle");
const galTitle = $("#amenities-gallery-title");
const galDesc = $("#galDesc");
const galTags = $("#galTags");
const galThumbs = $("#galThumbs");
const galCaptionBar = $("#galCaptionBar");

let galIndex = 0;
let galShowLegend = false;

const restartSlideAnim = (el) => {
    el.classList.remove("gm-slide-anim");
    void el.offsetWidth;
    el.classList.add("gm-slide-anim");
};

const renderGalleryLegend = () => {
        const zones = [
            "Arrival & Clubhouses",
            "Aquatic & Social",
            "Sports & Wellness",
            "Greens & Leisure",
        ];
        const grid = $("#galLegendGrid");
        grid.innerHTML = zones
            .map((zone) => {
                    const items = MASTER_PLAN_AMENITIES.filter((a) => a.zone === zone);
                    return `
        <div class="gm-zone-card">
          <div class="gm-zone-title">${zone}</div>
          <ul class="gm-zone-list">
            ${items
              .map(
                (item) =>
                  `<li><span class="gm-num-badge">${item.id}</span><span>${item.name}</span></li>`
              )
              .join("")}
          </ul>
        </div>
      `;
    })
    .join("");
};

const renderGalleryThumbnails = () => {
  galThumbs.innerHTML = GALLERY_SLIDES.map(
    (slide, idx) => `
      <button
        type="button"
        class="gm-thumb${idx === galIndex ? " active" : ""}"
        role="tab"
        aria-selected="${idx === galIndex}"
        aria-label="View ${slide.title}"
        data-slide-idx="${idx}"
      >
        <img loading="lazy" decoding="async" src="${slide.image}" alt="${slide.title}" />
        <div class="gm-thumb-text">
          <span class="gm-thumb-idx">${String(idx + 1).padStart(2, "0")}</span>
          <span class="gm-thumb-title">${slide.title}</span>
        </div>
      </button>
    `
  ).join("");

  galThumbs.querySelectorAll(".gm-thumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      galIndex = Number(btn.getAttribute("data-slide-idx"));
      updateGallerySlide();
    });
  });
};

const updateGallerySlide = () => {
  const slide = GALLERY_SLIDES[galIndex];
  galMainImg.src = slide.image;
  galMainImg.alt = slide.title;
  restartSlideAnim(galMainImg);

  galCounter.textContent = `${String(galIndex + 1).padStart(2, "0")} / ${String(
    GALLERY_SLIDES.length
  ).padStart(2, "0")}`;

  galSubtitle.textContent = slide.subtitle;
  galTitle.textContent = slide.title;
  galDesc.textContent = slide.description;
  restartSlideAnim(galCaptionBar);

  galTags.innerHTML = slide.legendNumbers
    .map((num) => MASTER_PLAN_AMENITIES.find((a) => a.id === num))
    .filter(Boolean)
    .map(
      (item) =>
        `<span class="gm-tag"><strong>#${item.id}</strong><span>${item.name}</span></span>`
    )
    .join("");

  const thumbButtons = galThumbs.querySelectorAll(".gm-thumb");
  thumbButtons.forEach((btn, idx) => {
    const active = idx === galIndex;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
    if (active) {
      btn.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  });
};

const setGalleryLegendMode = (show) => {
  galShowLegend = show;
  galGalleryView.hidden = show;
  galLegendView.hidden = !show;
  galLegendToggle.textContent = show ? "Gallery View" : "All 25 Amenities";
};

const openAmenitiesModal = () => {
  setGalleryLegendMode(false);
  updateGallerySlide();
  galleryModal.hidden = false;
  document.body.style.overflow = "hidden";
};

const closeAmenitiesModal = () => {
  galleryModal.hidden = true;
  document.body.style.overflow = "";
};

if (galleryModal && galGalleryView && galLegendView && galLegendToggle) {
  renderGalleryLegend();
  renderGalleryThumbnails();

  const openAmenitiesBtn = $("#openAmenitiesBtn");
  if (openAmenitiesBtn) openAmenitiesBtn.onclick = openAmenitiesModal;
  document.querySelectorAll(".hl-open-amenities").forEach((btn) => {
      btn.addEventListener("click", openAmenitiesModal);
  });
  const galCloseBtn = $("#galCloseBtn");
  if (galCloseBtn) galCloseBtn.onclick = closeAmenitiesModal;
  const galPrev = $("#galPrev");
  if (galPrev) {
    galPrev.onclick = () => {
      galIndex = (galIndex - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length;
      updateGallerySlide();
    };
  }
  const galNext = $("#galNext");
  if (galNext) {
    galNext.onclick = () => {
      galIndex = (galIndex + 1) % GALLERY_SLIDES.length;
      updateGallerySlide();
    };
  }
  galLegendToggle.onclick = () => setGalleryLegendMode(!galShowLegend);

  const bookFromGallery = () => {
    closeAmenitiesModal();
    scrollToBookForm("Site Visit", "Interested in a guided site & amenities tour.");
  };
  const galBookBtn = $("#galBookBtn");
  if (galBookBtn) galBookBtn.onclick = bookFromGallery;
  const galLegendBookBtn = $("#galLegendBookBtn");
  if (galLegendBookBtn) galLegendBookBtn.onclick = bookFromGallery;

  galleryModal.addEventListener("click", (e) => {
    if (e.target === galleryModal) closeAmenitiesModal();
  });
}

/* ========================================================
   FLOOR PLANS MODAL
   ======================================================== */
const floorModal = $("#floorPlansModal");
const fpTabs = $("#fpTabs");
const fpImg = $("#fpImg");
const fpTower = $("#fpTower");
const fpUnitTitle = $("#fpUnitTitle");
const fpUnitNote = $("#fpUnitNote");
const fpSuperArea = $("#fpSuperArea");
const fpPrice = $("#fpPrice");
const fpCarpet = $("#fpCarpet");
const fpExclusive = $("#fpExclusive");
const fpFloors = $("#fpFloors");
const fpListLabel = $("#fpListLabel");
const fpList = $("#fpList");
const fpEnquireBtn = $("#fpEnquireBtn");

let fpFilter = "All";
let fpFilteredList = [...UNIT_PLANS];
let fpSelectedIdx = 0;

const renderFloorPlanUnit = () => {
  const unit = fpFilteredList[fpSelectedIdx];
  const planImageUrl = new URL(unit.image, document.baseURI);
  planImageUrl.searchParams.set("v", "2");
  fpImg.src = planImageUrl.href;
  fpImg.alt = `${unit.tower} ${unit.bhk} ${unit.variant}`;

  fpTower.textContent = unit.tower;
  fpUnitTitle.textContent = `${unit.bhk} · ${unit.variant}`;
  fpUnitNote.textContent = unit.note || "";
  if (fpSuperArea) fpSuperArea.textContent = unit.superSqft || "—";
  if (fpPrice) fpPrice.textContent = unit.priceFrom || "On Request";
  fpCarpet.textContent = unit.carpetSqm;
  fpExclusive.textContent = unit.exclusiveSqm;
  fpFloors.textContent = unit.floors;
  fpEnquireBtn.innerHTML = `<span>Enquire for ${unit.bhk} ${unit.variant}</span><span class="pill-ar" aria-hidden="true">→</span>`;

  fpList.querySelectorAll(".fp-var-btn").forEach((btn, idx) => {
    btn.classList.toggle("on", idx === fpSelectedIdx);
  });
};

const applyFloorFilter = (filter) => {
  fpFilter = filter;
  fpFilteredList =
    filter === "All"
      ? [...UNIT_PLANS]
      : UNIT_PLANS.filter((u) => u.bhk === filter);
  fpSelectedIdx = 0;

  fpTabs.querySelectorAll(".fp-tab").forEach((btn) => {
    btn.classList.toggle("on", btn.getAttribute("data-filter") === fpFilter);
  });

  fpListLabel.textContent = `Select Variant (${fpFilteredList.length})`;
  fpList.innerHTML = fpFilteredList
    .map(
      (u, idx) => `
      <button type="button" class="fp-var-btn${
        idx === 0 ? " on" : ""
      }" data-unit-idx="${idx}">
        <span>${u.tower.split(" ")[0]} · ${u.bhk} (${u.variant})</span>
        <small>${u.superSqft}</small>
      </button>
    `
    )
    .join("");

  fpList.querySelectorAll(".fp-var-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      fpSelectedIdx = Number(btn.getAttribute("data-unit-idx"));
      renderFloorPlanUnit();
    });
  });

  renderFloorPlanUnit();
};

const openFloorPlansModal = (filter) => {
  applyFloorFilter(filter || "All");
  floorModal.hidden = false;
  document.body.style.overflow = "hidden";
};

const closeFloorPlansModal = () => {
  floorModal.hidden = true;
  document.body.style.overflow = "";
};

document.querySelectorAll("[data-open-plans]").forEach((el) => {
  el.addEventListener("click", () => {
    openFloorPlansModal(el.getAttribute("data-open-plans"));
  });
});

fpTabs.querySelectorAll(".fp-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyFloorFilter(btn.getAttribute("data-filter"));
  });
});

$("#fpCloseBtn").onclick = closeFloorPlansModal;
$("#fpPrev").onclick = () => {
  fpSelectedIdx =
    (fpSelectedIdx - 1 + fpFilteredList.length) % fpFilteredList.length;
  renderFloorPlanUnit();
};
$("#fpNext").onclick = () => {
  fpSelectedIdx = (fpSelectedIdx + 1) % fpFilteredList.length;
  renderFloorPlanUnit();
};

fpEnquireBtn.onclick = () => {
  const unit = fpFilteredList[fpSelectedIdx];
  closeFloorPlansModal();
  scrollToBookForm(
    unit.bhk,
    `Please share pricing & availability for ${unit.tower} — ${unit.bhk} ${unit.variant} (${unit.superSqft}, Carpet ${unit.carpetSqm}).`
  );
};

floorModal.addEventListener("click", (e) => {
  if (e.target === floorModal) closeFloorPlansModal();
});

/* ========================================================
   PROJECT GALLERY LIGHTBOX
   ======================================================== */
const GALLERY_LIGHTBOX_ITEMS = [
    { src: "./images/gallery-towers.webp", sub: "36-Storey Glass Towers & Reflecting Water Courts" },
    { src: "./images/gallery-pool.webp", sub: "Infinity Pool Deck & Sunken Courtyard Lounge" },
    { src: "./images/gallery-lobby.webp", sub: "Triple-Height Grand Arrival Lobby & Lounge" },
    { src: "./images/gallery-living.webp", sub: "Italian Marble Living Suite & Parkland Deck" },
    { src: "./images/gallery-zen.webp", sub: "Japanese Zen Landscaped Court & Yoga Pavilion" },
    { src: "./images/terrace-skyline.webp", sub: "Panoramic Sky Terrace Overlooking Golf Course Greens" },
];

const galleryLightbox = $("#galleryLightbox");
const glImg = $("#glImg");
const glSub = $("#glSub");
const glCounter = $("#glCounter");
let glIndex = 0;

const updateGalleryLightbox = () => {
    const item = GALLERY_LIGHTBOX_ITEMS[glIndex];
    if (!item || !glImg) return;
    glImg.src = item.src;
    glImg.alt = `Artistic Image — ${item.sub}`;
    restartSlideAnim(glImg);
    if (glSub) glSub.textContent = item.sub;
    if (glCounter) glCounter.textContent = `${String(glIndex + 1).padStart(2, "0")} / ${String(GALLERY_LIGHTBOX_ITEMS.length).padStart(2, "0")}`;
};

const openGalleryLightbox = (idx) => {
    if (!galleryLightbox) return;
    glIndex = idx;
    updateGalleryLightbox();
    galleryLightbox.hidden = false;
    document.body.style.overflow = "hidden";
};

const closeGalleryLightbox = () => {
    if (!galleryLightbox) return;
    galleryLightbox.hidden = true;
    document.body.style.overflow = "";
};

document.querySelectorAll(".gallery-card[data-gal-idx]").forEach((card) => {
    card.addEventListener("click", () => {
        openGalleryLightbox(Number(card.getAttribute("data-gal-idx")));
    });
});

if ($("#glCloseBtn")) $("#glCloseBtn").onclick = closeGalleryLightbox;
if ($("#glPrev")) {
    $("#glPrev").onclick = () => {
        glIndex = (glIndex - 1 + GALLERY_LIGHTBOX_ITEMS.length) % GALLERY_LIGHTBOX_ITEMS.length;
        updateGalleryLightbox();
    };
}
if ($("#glNext")) {
    $("#glNext").onclick = () => {
        glIndex = (glIndex + 1) % GALLERY_LIGHTBOX_ITEMS.length;
        updateGalleryLightbox();
    };
}
if (galleryLightbox) {
    galleryLightbox.addEventListener("click", (e) => {
        if (e.target === galleryLightbox) closeGalleryLightbox();
    });
}

/* Keyboard navigation across open popups */
window.addEventListener("keydown", (e) => {
  if (galleryLightbox && !galleryLightbox.hidden) {
    if (e.key === "Escape") closeGalleryLightbox();
    else if (e.key === "ArrowRight") {
      glIndex = (glIndex + 1) % GALLERY_LIGHTBOX_ITEMS.length;
      updateGalleryLightbox();
    } else if (e.key === "ArrowLeft") {
      glIndex = (glIndex - 1 + GALLERY_LIGHTBOX_ITEMS.length) % GALLERY_LIGHTBOX_ITEMS.length;
      updateGalleryLightbox();
    }
  } else if (!galleryModal.hidden) {
    if (e.key === "Escape") closeAmenitiesModal();
    else if (e.key === "ArrowRight" && !galShowLegend) {
      galIndex = (galIndex + 1) % GALLERY_SLIDES.length;
      updateGallerySlide();
    } else if (e.key === "ArrowLeft" && !galShowLegend) {
      galIndex = (galIndex - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length;
      updateGallerySlide();
    }
  } else if (!floorModal.hidden) {
    if (e.key === "Escape") closeFloorPlansModal();
    else if (e.key === "ArrowRight") {
      fpSelectedIdx = (fpSelectedIdx + 1) % fpFilteredList.length;
      renderFloorPlanUnit();
    } else if (e.key === "ArrowLeft") {
      fpSelectedIdx =
        (fpSelectedIdx - 1 + fpFilteredList.length) % fpFilteredList.length;
      renderFloorPlanUnit();
    }
  }
});

/* ========================================================
   EMI & ALL-IN OWNERSHIP COST CALCULATOR
   ======================================================== */
(() => {
    const calcPriceSlider = $("#calcPriceSlider");
    if (!calcPriceSlider) return;

    const tabBtns = document.querySelectorAll("[data-calc-tab]");
    const paneAllin = $("#calcPaneAllin");
    const paneEmi = $("#calcPaneEmi");
    const sumAllin = $("#calcSummaryAllin");
    const sumEmi = $("#calcSummaryEmi");

    const priceDisplay = $("#calcPriceDisplay");
    const presetBtns = document.querySelectorAll("[data-calc-preset]");
    const extraInput = $("#calcExtraInput");
    const buyerSelect = $("#calcBuyerSelect");
    const stageSelect = $("#calcStageSelect");
    const loanSlider = $("#calcLoanSlider");
    const loanDisplay = $("#calcLoanDisplay");

    const emiLoanSlider = $("#calcEmiLoanSlider");
    const emiLoanDisplay = $("#calcEmiLoanDisplay");
    const rateSlider = $("#calcRateSlider");
    const rateDisplay = $("#calcRateDisplay");
    const tenureSlider = $("#calcTenureSlider");
    const tenureDisplay = $("#calcTenureDisplay");

    const allinTotalValue = $("#allinTotalValue");
    const allinBaseValue = $("#allinBaseValue");
    const allinExtraValue = $("#allinExtraValue");
    const allinGstPct = $("#allinGstPct");
    const allinGstValue = $("#allinGstValue");
    const allinStampPct = $("#allinStampPct");
    const allinStampValue = $("#allinStampValue");
    const allinRegValue = $("#allinRegValue");
    const allinCashValue = $("#allinCashValue");

    const emiMonthlyValue = $("#emiMonthlyValue");
    const emiRatioPrincipal = $("#emiRatioPrincipal");
    const emiPrincipalPct = $("#emiPrincipalPct");
    const emiInterestPct = $("#emiInterestPct");
    const emiLoanPctLabel = $("#emiLoanPctLabel");
    const emiPrincipalValue = $("#emiPrincipalValue");
    const emiDownValue = $("#emiDownValue");
    const emiInterestValue = $("#emiInterestValue");
    const emiTotalPayableValue = $("#emiTotalPayableValue");

    const allinRequestBtn = $("#allinRequestBtn");
    const emiRequestBtn = $("#emiRequestBtn");

    let activeCalcMode = "allin";

    const fmtINRShort = (rupees) => {
        if (!Number.isFinite(rupees) || rupees <= 0) return "-";
        if (rupees >= 1e7) return `₹ ${(rupees / 1e7).toFixed(2)} Cr`;
        if (rupees >= 1e5) return `₹ ${(rupees / 1e5).toFixed(2)} L`;
        return `₹ ${Math.round(rupees).toLocaleString("en-IN")}`;
    };

    const fmtMonthlyEMI = (rupees) => {
        if (!Number.isFinite(rupees) || rupees <= 0) return "₹ 0";
        if (rupees >= 1e7) return `₹ ${(rupees / 1e7).toFixed(2)} Cr`;
        if (rupees >= 1e5) return `₹ ${(rupees / 1e5).toFixed(2)} L`;
        return `₹ ${Math.round(rupees).toLocaleString("en-IN")}`;
    };

    const syncRangeTrack = (input) => {
        const min = parseFloat(input.min) || 0;
        const max = parseFloat(input.max) || 100;
        const val = parseFloat(input.value) || 0;
        const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
        input.style.setProperty("--pct", `${Math.max(0, Math.min(100, pct)).toFixed(2)}%`);
    };

    const getRegFee = (agreementVal) => {
        if (agreementVal <= 500000) return 1000;
        if (agreementVal <= 1500000) return 10000;
        if (agreementVal <= 2500000) return 20000;
        return 50000;
    };

    const updateCalculator = () => {
        const priceCr = parseFloat(calcPriceSlider.value) || 9.39;
        const baseRupees = priceCr * 1e7;
        const extraRaw = Math.max(0, parseFloat(extraInput?.value || "0") || 0);
        const agreementRupees = baseRupees + extraRaw;

        const stampRate = parseFloat(buyerSelect?.value || "0.07");
        const gstRate = parseFloat(stageSelect?.value || "0.05");
        const loanPct = parseFloat(loanSlider?.value || "80");

        const gstAmt = agreementRupees * gstRate;
        const stampAmt = agreementRupees * stampRate;
        const regFee = getRegFee(agreementRupees);
        const totalCost = agreementRupees + gstAmt + stampAmt + regFee;
        const loanAmt = agreementRupees * (loanPct / 100);
        const cashNeeded = Math.max(0, totalCost - loanAmt);

        if (priceDisplay) priceDisplay.textContent = `₹ ${priceCr.toFixed(2)} Cr`;
        if (loanDisplay) {
            loanDisplay.textContent = loanPct === 0 ? "0% · ₹ 0" : `${loanPct}% · ${fmtINRShort(loanAmt)}`;
        }
        if (emiLoanDisplay) {
            const emiBaseLoanAmt = baseRupees * (loanPct / 100);
            emiLoanDisplay.textContent = loanPct === 0 ? "0% · ₹ 0" : `${loanPct}% · ${fmtINRShort(emiBaseLoanAmt)}`;
        }

        presetBtns.forEach((btn) => {
            const presetVal = parseFloat(btn.getAttribute("data-calc-preset") || "0");
            btn.classList.toggle("on", Math.abs(presetVal - priceCr) < 0.015);
        });

        // Update All-in summary
        if (allinTotalValue) allinTotalValue.textContent = fmtINRShort(totalCost);
        if (allinBaseValue) allinBaseValue.textContent = fmtINRShort(baseRupees);
        if (allinExtraValue) allinExtraValue.textContent = extraRaw > 0 ? fmtINRShort(extraRaw) : "-";
        if (allinGstPct) allinGstPct.textContent = `${Math.round(gstRate * 100)}%`;
        if (allinGstValue) allinGstValue.textContent = gstAmt > 0 ? fmtINRShort(gstAmt) : "₹ 0";
        if (allinStampPct) allinStampPct.textContent = `${Math.round(stampRate * 100)}%`;
        if (allinStampValue) allinStampValue.textContent = fmtINRShort(stampAmt);
        if (allinRegValue) allinRegValue.textContent = `₹ ${regFee.toLocaleString("en-IN")}`;
        if (allinCashValue) allinCashValue.textContent = fmtINRShort(cashNeeded);

        // Update EMI summary
        const annualRate = parseFloat(rateSlider?.value || "8.5");
        const tenureYears = parseInt(tenureSlider?.value || "20", 10);
        const principal = baseRupees * (loanPct / 100);
        const downPayment = Math.max(0, baseRupees - principal);
        const months = tenureYears * 12;
        const monthlyRate = annualRate / 12 / 100;

        let monthlyEmi = 0;
        let totalPayable = 0;
        let totalInterest = 0;

        if (principal > 0 && months > 0) {
            if (monthlyRate === 0) {
                monthlyEmi = principal / months;
            } else {
                const factor = Math.pow(1 + monthlyRate, months);
                monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
            }
            totalPayable = monthlyEmi * months;
            totalInterest = Math.max(0, totalPayable - principal);
        }

        const principalShare = totalPayable > 0 ? Math.round((principal / totalPayable) * 100) : 100;
        const interestShare = totalPayable > 0 ? 100 - principalShare : 0;

        if (rateDisplay) rateDisplay.textContent = `${annualRate.toFixed(2)}%`;
        if (tenureDisplay) tenureDisplay.textContent = `${tenureYears} Years`;
        if (emiMonthlyValue) emiMonthlyValue.innerHTML = `${fmtMonthlyEMI(monthlyEmi)}<small>/mo</small>`;
        if (emiRatioPrincipal) emiRatioPrincipal.style.width = `${principalShare}%`;
        if (emiPrincipalPct) emiPrincipalPct.textContent = `${principalShare}%`;
        if (emiInterestPct) emiInterestPct.textContent = `${interestShare}%`;
        if (emiLoanPctLabel) emiLoanPctLabel.textContent = `${loanPct}%`;
        if (emiPrincipalValue) emiPrincipalValue.textContent = principal > 0 ? fmtINRShort(principal) : "₹ 0";
        if (emiDownValue) emiDownValue.textContent = fmtINRShort(downPayment);
        if (emiInterestValue) emiInterestValue.textContent = totalInterest > 0 ? fmtINRShort(totalInterest) : "₹ 0";
        if (emiTotalPayableValue) emiTotalPayableValue.textContent = totalPayable > 0 ? fmtINRShort(totalPayable) : "₹ 0";

        [calcPriceSlider, loanSlider, emiLoanSlider, rateSlider, tenureSlider].forEach((el) => {
            if (el) syncRangeTrack(el);
        });
    };

    const setCalcMode = (mode) => {
        activeCalcMode = mode;
        const isEmi = mode === "emi";
        tabBtns.forEach((btn) => {
            const on = btn.getAttribute("data-calc-tab") === mode;
            btn.classList.toggle("on", on);
            btn.setAttribute("aria-selected", String(on));
        });
        if (paneAllin) paneAllin.hidden = isEmi;
        if (paneEmi) paneEmi.hidden = !isEmi;
        if (sumAllin) sumAllin.hidden = isEmi;
        if (sumEmi) sumEmi.hidden = !isEmi;
        updateCalculator();
    };

    tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => setCalcMode(btn.getAttribute("data-calc-tab") || "allin"));
    });

    presetBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetPrice = btn.getAttribute("data-calc-preset");
            if (!targetPrice) return;
            calcPriceSlider.value = targetPrice;
            updateCalculator();
        });
    });

    calcPriceSlider.addEventListener("input", updateCalculator);
    if (extraInput) extraInput.addEventListener("input", updateCalculator);
    if (buyerSelect) buyerSelect.addEventListener("change", updateCalculator);
    if (stageSelect) stageSelect.addEventListener("change", updateCalculator);

    if (loanSlider) {
        loanSlider.addEventListener("input", () => {
            if (emiLoanSlider) emiLoanSlider.value = loanSlider.value;
            updateCalculator();
        });
    }
    if (emiLoanSlider) {
        emiLoanSlider.addEventListener("input", () => {
            if (loanSlider) loanSlider.value = emiLoanSlider.value;
            updateCalculator();
        });
    }
    if (rateSlider) rateSlider.addEventListener("input", updateCalculator);
    if (tenureSlider) tenureSlider.addEventListener("input", updateCalculator);

    const guessInterestType = (priceCr) => (priceCr >= 16.5 ? "Villament" : priceCr >= 11.4 ? "4 BHK" : "3 BHK");

    if (allinRequestBtn) {
        allinRequestBtn.addEventListener("click", () => {
            const priceCr = parseFloat(calcPriceSlider.value) || 9.39;
            const totalTxt = allinTotalValue ? allinTotalValue.textContent : "";
            const cashTxt = allinCashValue ? allinCashValue.textContent : "";
            const buyerTxt = buyerSelect?.selectedOptions[0]?.textContent || "Man";
            const stageTxt = stageSelect?.selectedOptions[0]?.textContent || "Under construction";
            scrollToBookForm(
                guessInterestType(priceCr),
                `Please share the official unit cost sheet for ₹${priceCr.toFixed(2)} Cr (${buyerTxt} buyer, ${stageTxt}; estimated All-In ${totalTxt}, Cash needed ${cashTxt}).`
            );
        });
    }

    if (emiRequestBtn) {
        emiRequestBtn.addEventListener("click", () => {
            const priceCr = parseFloat(calcPriceSlider.value) || 9.39;
            const emiTxt = emiMonthlyValue ? emiMonthlyValue.textContent : "";
            const loanPct = loanSlider?.value || "80";
            const years = tenureSlider?.value || "20";
            scrollToBookForm(
                guessInterestType(priceCr),
                `Please share bank loan sanction options & CLP for ₹${priceCr.toFixed(2)} Cr (${loanPct}% loan for ${years} years, indicative EMI ${emiTxt}).`
            );
        });
    }

    setCalcMode(activeCalcMode);
})();


/* ========================================================
   SECTION 10: INTERACTIVE PEER COMPARISON TABLE
   ======================================================== */
(() => {
    const peerSelects = document.querySelectorAll("[data-peer-select]");
    if (!peerSelects.length) return;

    const COMPARE_PEERS = [
        {
            id: "godrej-miraya",
            name: "Godrej Miraya",
            loc: "Sector 43, Gurgaon",
            from: "₹ 9.49 Cr",
            psf: "-",
            configs: "3 BHK, 4 BHK",
            sizes: "2,771 - 3,971 sq ft",
            land: "5.16 Acres",
            status: "Under Construction",
            possession: "May 2028",
            developer: "Godrej Properties"
        },
        {
            id: "dlf-park-place",
            name: "DLF Park Place",
            loc: "Sector 54, Gurgaon",
            from: "₹ 7.25 Cr",
            psf: "-",
            configs: "3 BHK, 4 BHK",
            sizes: "1,677 - 2,677 sq ft",
            land: "-",
            status: "Ready to Move",
            possession: "-",
            developer: "DLF Home Developers Ltd"
        },
        {
            id: "dlf-grove",
            name: "DLF Grove",
            loc: "DLF Phase 5, Gurgaon",
            from: "₹ 6.50 Cr",
            psf: "-",
            configs: "4 BHK, 5 BHK",
            sizes: "2,400 - 5,000 sq ft",
            land: "-",
            status: "Ready to Move",
            possession: "Completed",
            developer: "DLF Home Developers Ltd"
        },
        {
            id: "godrej-astra",
            name: "Godrej Astra",
            loc: "Sector 54, Gurgaon",
            from: "₹ 9.95 Cr",
            psf: "₹ 33,200",
            configs: "3 BHK, 4 BHK",
            sizes: "3,050 - 4,200 sq ft",
            land: "2.76 Acres",
            status: "Under Construction",
            possession: "December 2031",
            developer: "Godrej Properties"
        },
        {
            id: "dlf-the-crest",
            name: "DLF The Crest",
            loc: "Sector 54, Gurgaon",
            from: "₹ 14.50 Cr",
            psf: "₹ 44,500",
            configs: "3 BHK, 4 BHK, Penthouse",
            sizes: "2,626 - 6,221 sq ft",
            land: "8.82 Acres",
            status: "Ready to Move",
            possession: "Completed",
            developer: "DLF Home Developers Ltd"
        },
        {
            id: "dlf-camellias",
            name: "DLF The Camellias",
            loc: "Sector 42, Gurgaon",
            from: "₹ 55.00 Cr",
            psf: "₹ 75,000",
            configs: "4 BHK, 5 BHK, 6 BHK",
            sizes: "7,361 - 16,000 sq ft",
            land: "17.5 Acres",
            status: "Ready to Move",
            possession: "Completed",
            developer: "DLF Home Developers Ltd"
        },
        {
            id: "godrej-aristocrat",
            name: "Godrej Aristocrat",
            loc: "Sector 49, Gurgaon",
            from: "₹ 5.45 Cr",
            psf: "₹ 23,500",
            configs: "3 BHK, 4 BHK",
            sizes: "1,800 - 3,400 sq ft",
            land: "9.5 Acres",
            status: "Under Construction",
            possession: "July 2030",
            developer: "Godrej Properties"
        },
        {
            id: "tulip-monsella",
            name: "Tulip Monsella",
            loc: "Sector 53, Gurgaon",
            from: "₹ 8.60 Cr",
            psf: "₹ 29,800",
            configs: "3 BHK, 4 BHK, 5 BHK",
            sizes: "2,874 - 4,503 sq ft",
            land: "20 Acres",
            status: "Under Construction",
            possession: "March 2029",
            developer: "Tulip Infratech"
        }
    ];

    const selectedIds = ["godrej-miraya", "dlf-park-place", "dlf-grove"];
    const METRIC_KEYS = ["from", "psf", "configs", "sizes", "land", "status", "possession", "developer"];

    const renderPeerSlot = (slotIdx) => {
        const peer = COMPARE_PEERS.find((p) => p.id === selectedIds[slotIdx]) || COMPARE_PEERS[0];
        const nameEl = $(`#cmpName${slotIdx}`);
        const locEl = $(`#cmpLoc${slotIdx}`);
        if (nameEl) nameEl.textContent = peer.name;
        if (locEl) locEl.textContent = peer.loc;

        METRIC_KEYS.forEach((key) => {
            const cell = document.querySelector(`[data-peer-cell="${slotIdx}:${key}"]`);
            if (cell) cell.textContent = peer[key] || "-";
        });
    };

    const populateSelects = () => {
        peerSelects.forEach((select) => {
            const slotIdx = Number(select.getAttribute("data-peer-select"));
            const currentId = selectedIds[slotIdx];
            select.innerHTML = "";
            COMPARE_PEERS.forEach((peer) => {
                const opt = document.createElement("option");
                opt.value = peer.id;
                opt.textContent = `${peer.name} (${peer.loc})`;
                if (peer.id === currentId) opt.selected = true;
                select.appendChild(opt);
            });
        });
    };

    peerSelects.forEach((select) => {
        select.addEventListener("change", () => {
            const slotIdx = Number(select.getAttribute("data-peer-select"));
            const nextId = select.value;
            const conflictIdx = selectedIds.findIndex((id, idx) => id === nextId && idx !== slotIdx);
            if (conflictIdx !== -1) {
                selectedIds[conflictIdx] = selectedIds[slotIdx];
            }
            selectedIds[slotIdx] = nextId;
            populateSelects();
            [0, 1, 2].forEach(renderPeerSlot);
        });
    });

    populateSelects();
    [0, 1, 2].forEach(renderPeerSlot);

    const cmpRequestBtn = $("#cmpRequestBtn");
    if (cmpRequestBtn) {
        cmpRequestBtn.addEventListener("click", () => {
            const activeNames = selectedIds
                .map((id) => COMPARE_PEERS.find((p) => p.id === id)?.name)
                .filter(Boolean)
                .join(", ");
            scrollToBookForm(
                "3 BHK",
                `Please share a detailed side-by-side cost sheet & floor area comparison of Godrej Samaris (Sector 53) vs. ${activeNames}.`
            );
        });
    }
})();

/* ---------- Bottom-Right Quick Action Dock (Call & WhatsApp) ---------- */
(() => {
    const qaDock = document.getElementById("qaDock");
    const qaTrigger = document.getElementById("qaTrigger");
    const qaMenu = document.getElementById("qaMenu");
    if (!qaDock || !qaTrigger || !qaMenu) return;

    const setOpen = (isOpen) => {
        qaDock.classList.toggle("open", isOpen);
        qaTrigger.setAttribute("aria-expanded", String(isOpen));
        qaMenu.setAttribute("aria-hidden", String(!isOpen));
    };

    qaTrigger.addEventListener("click", (event) => {
        event.stopPropagation();
        setOpen(!qaDock.classList.contains("open"));
    });

    qaMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            setOpen(false);
        });
    });

    document.addEventListener("click", (event) => {
        if (qaDock.classList.contains("open") && !qaDock.contains(event.target)) {
            setOpen(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && qaDock.classList.contains("open")) {
            const focusInside = qaDock.contains(document.activeElement);
            setOpen(false);
            if (focusInside) qaTrigger.focus();
        }
    });
})();