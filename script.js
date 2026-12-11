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
        subtitle: "7.413 Acres · 25 Planned Destinations",
        description: "Complete 29,999.46 sq. m. estate plan featuring Towers Fortune (T4) & Fate (T5), Cosmos & Confluence clubhouses, central vehicle-free greens, and a continuous perimeter Nature Trail.",
        image: "./images/master-plan-full.jpg",
        legendNumbers: [1, 2, 3, 4, 5, 6, 8, 11, 13, 16, 17, 25],
    },
    {
        id: "pool-confluence",
        title: "Confluence Club & Pool Deck",
        subtitle: "Club 02 Wellness · Aquatic Courtyard",
        description: "Resort-scale Swimming Pool and dedicated Kid’s Pool anchored by Confluence (Club 02 - Wellness & Café), Sunken Court seating, Alfresco decks, and tranquil Water Features.",
        image: "./images/pool-courtyard.jpg",
        legendNumbers: [4, 5, 6, 7, 18, 20, 21, 22, 24],
    },
    {
        id: "sports-arena",
        title: "Active Sports Zone",
        subtitle: "Multi Sports Court & Cricket Practice Pitch",
        description: "Dedicated Multi Sports Court surrounded by shaded Seating Courts, alongside a full-length Cricket Practice Pitch along the northern green belt.",
        image: "./images/sports-court.jpg",
        legendNumbers: [6, 7, 8, 9, 10, 12, 13, 14],
    },
    {
        id: "botanical-greens",
        title: "Yoga, Topiary & Celebration Lawns",
        subtitle: "Central Landscaped Sanctuary",
        description: "Serene central greens linking the Celebration Lawn and Feature Pavilion to quiet Yoga Gardens, sculpted Topiary Courts, and shaded Garden Pavilions.",
        image: "./images/gardens-yoga.jpg",
        legendNumbers: [6, 7, 9, 10, 11, 18, 19],
    },
    {
        id: "cosmos-arrival",
        title: "Cosmos Club & Grand Arrival",
        subtitle: "Club 01 · Fortune (T4) & Fate (T5)",
        description: "Grand Main Entry with Entrance Feature Wall, dedicated Clubhouse Entry and Drop-off serving Cosmos (Club 01), retail frontage, and residential lobbies.",
        image: "./images/cosmos-arrival.jpg",
        legendNumbers: [1, 2, 3, 4, 5, 21, 22, 23],
    },
    {
        id: "leisure-trail",
        title: "Outdoor Gym, Kids Play & Nature Trail",
        subtitle: "Every Generation Covered",
        description: "Dedicated Outdoor Gym, interactive Kid’s Play zone, Game Area, Pets Park, Senior Citizen Area, and perimeter Nature Trail woven through dense tree canopies.",
        image: "./images/leisure-trail.jpg",
        legendNumbers: [11, 12, 14, 15, 16, 17, 18, 19, 25],
    },
    {
        id: "central-courtyard",
        title: "Central Podium Vista",
        subtitle: "Seamless Club-to-Garden Panorama",
        description: "Panoramic central axis bridging active play courts, Co-working gardens, Celebration Lawn, and Confluence Wellness Club without surface vehicular traffic.",
        image: "./images/amenities-banner.jpg",
        legendNumbers: [4, 5, 6, 7, 8, 9, 11, 20, 21, 22, 24],
    },
];

const UNIT_PLANS = [{
        id: "t4-2bhk-g2-refuge",
        bhk: "2 BHK",
        tower: "Fortune (T4)",
        variant: "Grandeur-2 (Refuge)",
        floors: "17th, 26th & 34th Floors",
        carpetSqm: "127.13 sqm",
        exclusiveSqm: "27.59 sqm",
        image: "./images/plan-2bhk-fortune.jpg",
        note: "Dual balconies & wide living-dining",
    },
    {
        id: "t5-2bhk-g4-refuge",
        bhk: "2 BHK",
        tower: "Fate (T5)",
        variant: "Grandeur-4 (Refuge)",
        floors: "17th, 26th & 34th Floors",
        carpetSqm: "127.35 sqm",
        exclusiveSqm: "27.96 sqm",
        image: "./images/plan-2bhk-fate.jpg",
        note: "Refuge floor corner orientation",
    },
    {
        id: "t4-3bhk-g1",
        bhk: "3 BHK",
        tower: "Fortune (T4)",
        variant: "Grandeur-1",
        floors: "1st to 34th Floors",
        carpetSqm: "152.93 sqm",
        exclusiveSqm: "34.23 sqm",
        image: "./images/plan-3bhk-fortune-g1.jpg",
        note: "Expansive 7'6\" deck balcony",
    },
    {
        id: "t4-3bhk-g2",
        bhk: "3 BHK",
        tower: "Fortune (T4)",
        variant: "Grandeur-2",
        floors: "2nd–16th, 18th–25th, 27th–33rd",
        carpetSqm: "152.19 sqm",
        exclusiveSqm: "33.96 sqm",
        image: "./images/plan-3bhk-fortune-g2.jpg",
        note: "Walk-in wardrobes & utility",
    },
    {
        id: "t4-3bhk-l2a",
        bhk: "3 BHK",
        tower: "Fortune (T4)",
        variant: "Luxe-2A (+ Study)",
        floors: "1st to 5th Floors",
        carpetSqm: "200.01 sqm",
        exclusiveSqm: "38.21 sqm",
        image: "./images/plan-3bhk-fortune-l2a.jpg",
        note: "Dedicated study, puja & wrap balcony",
    },
    {
        id: "t5-3bhk-g3",
        bhk: "3 BHK",
        tower: "Fate (T5)",
        variant: "Grandeur-3",
        floors: "1st to 34th Floors",
        carpetSqm: "148.55 sqm",
        exclusiveSqm: "35.17 sqm",
        image: "./images/plan-3bhk-fate-g3.jpg",
        note: "Corner light-filled layout",
    },
    {
        id: "t5-3bhk-g4",
        bhk: "3 BHK",
        tower: "Fate (T5)",
        variant: "Grandeur-4",
        floors: "2nd–16th, 18th–25th, 27th–33rd",
        carpetSqm: "153.35 sqm",
        exclusiveSqm: "33.83 sqm",
        image: "./images/plan-3bhk-fate-g4.jpg",
        note: "Private foyer & generous dining",
    },
    {
        id: "t5-3bhk-l3a",
        bhk: "3 BHK",
        tower: "Fate (T5)",
        variant: "Luxe-3A (+ Study)",
        floors: "1st to 5th Floors",
        carpetSqm: "202.56 sqm",
        exclusiveSqm: "38.55 sqm",
        image: "./images/plan-3bhk-fate-l3a.jpg",
        note: "Dedicated study & oversized deck",
    },
    {
        id: "t4-4bhk-l1",
        bhk: "4 BHK",
        tower: "Fortune (T4)",
        variant: "Luxe-1",
        floors: "1st to 34th Floors",
        carpetSqm: "194.57 sqm",
        exclusiveSqm: "42.91 sqm",
        image: "./images/plan-4bhk-fortune-l1.jpg",
        note: "27'4\" living-dining + puja & store",
    },
    {
        id: "t4-4bhk-l2",
        bhk: "4 BHK",
        tower: "Fortune (T4)",
        variant: "Luxe-2",
        floors: "6th to 34th Floors",
        carpetSqm: "192.44 sqm",
        exclusiveSqm: "44.91 sqm",
        image: "./images/plan-4bhk-fortune-l2.jpg",
        note: "Wrap-around dual-aspect balconies",
    },
    {
        id: "t5-4bhk-l3",
        bhk: "4 BHK",
        tower: "Fate (T5)",
        variant: "Luxe-3",
        floors: "6th to 34th Floors",
        carpetSqm: "193.47 sqm",
        exclusiveSqm: "45.37 sqm",
        image: "./images/plan-4bhk-fate-l3.jpg",
        note: "Expansive exclusive balcony zones",
    },
    {
        id: "t5-4bhk-l4",
        bhk: "4 BHK",
        tower: "Fate (T5)",
        variant: "Luxe-4",
        floors: "1st to 34th Floors",
        carpetSqm: "192.31 sqm",
        exclusiveSqm: "45.22 sqm",
        image: "./images/plan-4bhk-fate-l4.jpg",
        note: "Private utility, store & puja suite",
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
    bg.textContent = open ? "✕" : "☰";
};

nv.querySelectorAll("a").forEach((a) => {
    a.onclick = () => {
        nv.classList.remove("open");
        bg.setAttribute("aria-expanded", "false");
        bg.textContent = "☰";
    };
});

/* Scroll-spy */
const navLinks = [...nv.querySelectorAll("a")];
const navSections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));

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
    big.style.fontSize = Math.min(100 * k * 0.995, 260) + "px";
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

form.onsubmit = async (e) => {
    e.preventDefault();
    const ok =
        $("#lead-form-Name").value.trim() &&
        /^[0-9+\s-]{8,15}$/.test($("#lead-form-Phone").value.trim()) &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#lead-form-Email").value.trim()) &&
        $("#lead-form-Interest").value &&
        $("#lead-form-Consent").checked;

    if (!ok) {
        formStatus.textContent =
            "Please enter your name, a valid phone number and email, your interest, and accept the consent.";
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
        source: "Godrej Samaris website",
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
        <img src="${slide.image}" alt="${slide.title}" />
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

renderGalleryLegend();
renderGalleryThumbnails();

$("#openAmenitiesBtn").onclick = openAmenitiesModal;
$("#galCloseBtn").onclick = closeAmenitiesModal;
$("#galPrev").onclick = () => {
  galIndex = (galIndex - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length;
  updateGallerySlide();
};
$("#galNext").onclick = () => {
  galIndex = (galIndex + 1) % GALLERY_SLIDES.length;
  updateGallerySlide();
};
galLegendToggle.onclick = () => setGalleryLegendMode(!galShowLegend);

const bookFromGallery = () => {
  closeAmenitiesModal();
  scrollToBookForm("", "Interested in a guided site & amenities tour.");
};
$("#galBookBtn").onclick = bookFromGallery;
$("#galLegendBookBtn").onclick = bookFromGallery;

galleryModal.addEventListener("click", (e) => {
  if (e.target === galleryModal) closeAmenitiesModal();
});

/* ========================================================
   FLOOR PLANS MODAL
   ======================================================== */
const floorModal = $("#floorPlansModal");
const fpTabs = $("#fpTabs");
const fpImg = $("#fpImg");
const fpTower = $("#fpTower");
const fpUnitTitle = $("#fpUnitTitle");
const fpUnitNote = $("#fpUnitNote");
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
  fpImg.src = unit.image;
  fpImg.alt = `${unit.tower} ${unit.bhk} ${unit.variant}`;
  restartSlideAnim(fpImg);

  fpTower.textContent = unit.tower;
  fpUnitTitle.textContent = `${unit.bhk} · ${unit.variant}`;
  fpUnitNote.textContent = unit.note || "";
  fpCarpet.textContent = unit.carpetSqm;
  fpExclusive.textContent = unit.exclusiveSqm;
  fpFloors.textContent = unit.floors;
  fpEnquireBtn.innerHTML = `Enquire for ${unit.bhk} ${unit.variant} <span>→</span>`;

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
        <small>${u.carpetSqm}</small>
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
    `Please share pricing & availability for ${unit.tower} — ${unit.bhk} ${unit.variant} (${unit.carpetSqm} Carpet).`
  );
};

floorModal.addEventListener("click", (e) => {
  if (e.target === floorModal) closeFloorPlansModal();
});

/* Keyboard navigation across open popups */
window.addEventListener("keydown", (e) => {
  if (!galleryModal.hidden) {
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
