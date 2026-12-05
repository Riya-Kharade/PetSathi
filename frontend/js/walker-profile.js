/**
 * ============================================================================
 * PetSathi - Walker Profiles Interactive Logic (frontend/js/walker-profile.js)
 * Renders sample demonstration walker profiles, powers search & multi-filter
 * discovery, handles individual profile modal + demo enquiries, manages photo
 * upload/preview/validation, and validates the Become a Walker form.
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  // --------------------------------------------------------------------------
  // 1. Sample Demonstration Walker Data
  // --------------------------------------------------------------------------
  const SAMPLE_WALKERS = [
    {
      id: "sample-aarav",
      name: "Aarav Deshmukh",
      city: "Pune",
      location: "Kothrud, Pune",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      experienceYears: 4,
      shortIntro: "Patient, energetic dog walker experienced with daily leash routines, reactive rescue dogs, and structured morning walks.",
      fullBio: "I have spent the past four years helping busy pet parents in Kothrud and Karve Nagar keep their dogs active and calm. I focus on positive-reinforcement leash manners, shaded routes, and post-walk hydration checks.",
      preferredSizes: ["Medium", "Large"],
      breedsLabel: "Medium & Large Breeds (Labradors, Indies, Retrievers)",
      petsHandled: "Dogs (Puppies, Adults & Energetic Rescues)",
      preferredDuration: "30 mins / 45 mins / 60 mins",
      services: ["Daily Leash Walks", "Solo Walks", "Puppy Care"],
      availabilityTags: ["Weekdays", "Morning", "Evening"],
      availabilityText: "Mon – Sat • 6:30 AM – 9:30 AM & 5:30 PM – 8:00 PM",
      languages: ["English", "Hindi", "Marathi"],
      rating: "4.9",
      sampleReviews: 18,
      skills: ["Leash Reactivity Handling", "Basic Obedience Cues", "Pet First-Aid Basics"],
      testimonials: [
        {
          author: "Sneha R. (Sample Demo Review)",
          text: "Aarav is punctual and always sends a quick hydration and route update after walking our Indie."
        },
        {
          author: "Vikram M. (Sample Demo Review)",
          text: "Our Labrador calmed down noticeably on evening walks after two weeks with Aarav."
        }
      ],
      isSessionDemo: false
    },
    {
      id: "sample-meera",
      name: "Meera Nair",
      city: "Bengaluru",
      location: "Indiranagar, Bengaluru",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
      experienceYears: 5,
      shortIntro: "Calm caregiver specializing in senior dogs, gentle mobility strolls, and attentive apartment pet sitting.",
      fullBio: "With over five years of volunteer shelter experience and neighbourhood pet sitting in Indiranagar, I specialize in slow-paced walks for senior dogs, post-recovery pets, and shy small breeds.",
      preferredSizes: ["Small", "Medium"],
      breedsLabel: "Small & Medium Breeds (Beagles, Dachshunds, Shih Tzus, Seniors)",
      petsHandled: "Senior Dogs, Small Breeds & Indoor Cats",
      preferredDuration: "20 mins / 30 mins / 45 mins",
      services: ["Senior Dog Strolls", "Daily Leash Walks", "Pet Sitting"],
      availabilityTags: ["Weekdays", "Weekends", "Morning"],
      availabilityText: "Tue – Sun • 7:00 AM – 11:00 AM",
      languages: ["English", "Hindi", "Malayalam", "Kannada"],
      rating: "5.0",
      sampleReviews: 24,
      skills: ["Senior Mobility Support", "Medication Reminder Routine", "Gentle Harness Fitting"],
      testimonials: [
        {
          author: "Divya K. (Sample Demo Review)",
          text: "Meera is wonderfully patient with our 12-year-old Beagle and never rushes his pace."
        }
      ],
      isSessionDemo: false
    },
    {
      id: "sample-rohan",
      name: "Rohan Joshi",
      city: "Mumbai",
      location: "Bandra West, Mumbai",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      experienceYears: 3,
      shortIntro: "Active coastal-route walker offering solo walks and structured play sessions for high-energy dogs.",
      fullBio: "I walk dogs individually along quieter lanes and promenades in Bandra West so every dog gets undivided attention without pack-walking stress.",
      preferredSizes: ["Small", "Medium", "Large"],
      breedsLabel: "All Sizes (Golden Retrievers, Cockers, Indies)",
      petsHandled: "Dogs of all ages",
      preferredDuration: "45 mins / 60 mins",
      services: ["Solo Walks", "Daily Leash Walks"],
      availabilityTags: ["Weekdays", "Evening"],
      availabilityText: "Mon – Fri • 5:00 PM – 8:30 PM",
      languages: ["English", "Hindi", "Marathi"],
      rating: "4.8",
      sampleReviews: 14,
      skills: ["Solo Leash Focus", "Heat & Pavement Safety", "Loose-Leash Reinforcement"],
      testimonials: [
        {
          author: "Neha S. (Sample Demo Review)",
          text: "Great communication and very mindful of traffic and stray-dog intersections."
        }
      ],
      isSessionDemo: false
    },
    {
      id: "sample-ananya",
      name: "Ananya Verma",
      city: "Delhi NCR",
      location: "Sector 29, Gurugram",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      experienceYears: 2,
      shortIntro: "Dedicated puppy-care specialist focusing on short potty breaks, socialization, and gentle leash training.",
      fullBio: "Puppies need frequent, short, positive outings rather than exhausting marathons. I assist pet parents in Gurugram with midday puppy breaks, basic name recall, and safe park exposure.",
      preferredSizes: ["Small", "Medium"],
      breedsLabel: "Puppies, Small & Medium Breeds",
      petsHandled: "Puppies (3–12 months) & Small Dogs",
      preferredDuration: "20 mins / 30 mins",
      services: ["Puppy Care", "Daily Leash Walks", "Pet Sitting"],
      availabilityTags: ["Weekdays", "Weekends", "Morning", "Evening"],
      availabilityText: "Mon – Sun • 8:00 AM – 10:30 AM & 4:30 PM – 7:00 PM",
      languages: ["English", "Hindi"],
      rating: "4.9",
      sampleReviews: 11,
      skills: ["Puppy Potty Schedules", "Positive Treat Reinforcement", "Crate & Feeding Routines"],
      testimonials: [
        {
          author: "Karan T. (Sample Demo Review)",
          text: "Ananya helped our 4-month-old puppy get comfortable on a harness within days."
        }
      ],
      isSessionDemo: false
    },
    {
      id: "sample-siddharth",
      name: "Siddharth Rao",
      city: "Hyderabad",
      location: "Jubilee Hills, Hyderabad",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
      experienceYears: 6,
      shortIntro: "Experienced large-breed handler comfortable with strong pullers, Huskies, German Shepherds, and Dobermans.",
      fullBio: "Over six years of working with large working breeds, I prioritize calm leadership, double-clip harness security, and early-morning temperature-safe walks.",
      preferredSizes: ["Large"],
      breedsLabel: "Large Breeds (GSD, Husky, Golden Retriever, Boxer)",
      petsHandled: "Medium & Large Dogs",
      preferredDuration: "45 mins / 60 mins",
      services: ["Solo Walks", "Daily Leash Walks", "Senior Dog Strolls"],
      availabilityTags: ["Weekdays", "Weekends", "Morning"],
      availabilityText: "Mon – Sat • 6:00 AM – 9:30 AM",
      languages: ["English", "Hindi", "Telugu"],
      rating: "4.9",
      sampleReviews: 29,
      skills: ["Large-Breed Leash Control", "Canine Body Language", "Emergency First Aid"],
      testimonials: [
        {
          author: "Prashanth G. (Sample Demo Review)",
          text: "Confident and calm with our 36 kg German Shepherd—always checks harness clips twice."
        }
      ],
      isSessionDemo: false
    },
    {
      id: "sample-priya",
      name: "Priya Kulkarni",
      city: "Pune",
      location: "Baner, Pune",
      photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      experienceYears: 3,
      shortIntro: "Weekend and evening walker offering attentive solo strolls and drop-in feeding visits for dogs and cats.",
      fullBio: "I partner with pet families in Baner and Balewadi for reliable weekend walks, evening exercise, and calm home feeding visits when owners are travelling.",
      preferredSizes: ["Small", "Medium"],
      breedsLabel: "Small & Medium Breeds (Pugs, Indies, Cocker Spaniels)",
      petsHandled: "Dogs & Indoor Cats",
      preferredDuration: "30 mins / 45 mins",
      services: ["Daily Leash Walks", "Pet Sitting", "Puppy Care"],
      availabilityTags: ["Weekends", "Evening"],
      availabilityText: "Fri – Sun • 7:00 AM – 10:00 AM & 5:30 PM – 8:00 PM",
      languages: ["English", "Hindi", "Marathi"],
      rating: "4.8",
      sampleReviews: 15,
      skills: ["Multi-Pet Household Care", "Photo Check-Ins", "Calm Indoor Enrichment"],
      testimonials: [
        {
          author: "Ruchi P. (Sample Demo Review)",
          text: "Super dependable on weekends and always keeps fresh water refilled before leaving."
        }
      ],
      isSessionDemo: false
    }
  ];

  let walkersList = [...SAMPLE_WALKERS];

  // --------------------------------------------------------------------------
  // 2. DOM References
  // --------------------------------------------------------------------------
  const profilesGrid = document.getElementById("walkerProfilesGrid");
  const resultCountEl = document.getElementById("walkerResultCount");
  const emptyStateEl = document.getElementById("walkerEmptyState");

  const searchInput = document.getElementById("walkerSearchInput");
  const filterLocation = document.getElementById("filterLocation");
  const filterExperience = document.getElementById("filterExperience");
  const filterService = document.getElementById("filterService");
  const filterPetSize = document.getElementById("filterPetSize");
  const filterAvailability = document.getElementById("filterAvailability");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const emptyResetBtn = document.getElementById("emptyResetBtn");
  const catPills = document.querySelectorAll(".wp-cat-pill");

  // Modal Elements
  const modalBackdrop = document.getElementById("walkerDetailModal");
  const modalContent = document.getElementById("walkerModalContent");
  const closeModalBtn = document.getElementById("closeWalkerModalBtn");

  // Photo Upload Elements
  const photoUploadBox = document.getElementById("groupProfilePhoto");
  const photoInput = document.getElementById("walkerPhotoInput");
  const triggerPhotoUploadBtn = document.getElementById("triggerPhotoUploadBtn");
  const removePhotoBtn = document.getElementById("removePhotoBtn");
  const uploadBtnLabel = document.getElementById("uploadBtnLabel");
  const selectedFileName = document.getElementById("selectedFileName");
  const photoPreviewImg = document.getElementById("photoPreviewImg");
  const photoPlaceholder = document.getElementById("photoPlaceholder");
  const photoError = document.getElementById("photoError");

  // Registration Form Elements
  const regForm = document.getElementById("walkerRegistrationForm");
  const regSuccessBanner = document.getElementById("registrationSuccessBanner");
  const regSuccessText = document.getElementById("registrationSuccessText");
  const resetRegistrationBtn = document.getElementById("resetRegistrationBtn");

  const regFullName = document.getElementById("regFullName");
  const regEmail = document.getElementById("regEmail");
  const regPhone = document.getElementById("regPhone");
  const regLocation = document.getElementById("regLocation");
  const regExperience = document.getElementById("regExperience");
  const regTimings = document.getElementById("regTimings");
  const regLanguages = document.getElementById("regLanguages");
  const regIntro = document.getElementById("regIntro");
  const regIntroCount = document.getElementById("regIntroCount");
  const regSkills = document.getElementById("regSkills");

  // Live Card Preview Elements
  const liveCardAvatar = document.getElementById("liveCardAvatar");
  const liveCardPlaceholder = document.getElementById("liveCardPlaceholder");
  const liveCardName = document.getElementById("liveCardName");
  const liveCardLocation = document.getElementById("liveCardLocation");
  const liveCardBio = document.getElementById("liveCardBio");
  const liveCardExp = document.getElementById("liveCardExp");
  const liveCardLang = document.getElementById("liveCardLang");
  const liveCardAvail = document.getElementById("liveCardAvail");
  const liveCardTags = document.getElementById("liveCardTags");

  let uploadedPhotoDataUrl = "";

  // --------------------------------------------------------------------------
  // 3. Render Sample Walker Cards
  // --------------------------------------------------------------------------
  function renderWalkers(items) {
    if (!profilesGrid) return;

    if (!items.length) {
      profilesGrid.innerHTML = "";
      if (emptyStateEl) emptyStateEl.hidden = false;
      if (resultCountEl) resultCountEl.textContent = "Showing 0 sample walker profiles";
      return;
    }

    if (emptyStateEl) emptyStateEl.hidden = true;
    if (resultCountEl) {
      resultCountEl.textContent = `Showing ${items.length} sample walker profile${items.length === 1 ? "" : "s"}`;
    }

    profilesGrid.innerHTML = items
      .map((walker) => {
        const badgeLabel = walker.isSessionDemo ? "Session Preview" : "Sample Profile";
        const ratingMarkup = walker.isSessionDemo
          ? `<span class="wp-rating-score"><i class="fa-solid fa-sparkles" aria-hidden="true"></i> New Demo Entry</span>`
          : `<span class="wp-rating-score"><i class="fa-solid fa-star" aria-hidden="true"></i> ${escapeHtml(walker.rating)} (${walker.sampleReviews} sample reviews)</span>`;

        const avatarMarkup = walker.photo
          ? `<img src="${escapeHtml(walker.photo)}" alt="${escapeHtml(walker.name)} profile photo" class="wp-card-avatar" onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';"><div class="wp-card-avatar-fallback" style="display:none" aria-hidden="true"><i class="fa-solid fa-user"></i></div>`
          : `<div class="wp-card-avatar-fallback" aria-hidden="true"><i class="fa-solid fa-user"></i></div>`;

        const tagsHtml = [
          ...walker.services.slice(0, 2),
          ...walker.preferredSizes.map((s) => `${s} Breeds`)
        ]
          .map((tag) => `<span class="wp-tag">${escapeHtml(tag)}</span>`)
          .join("");

        return `
          <article class="wp-walker-card">
            <div class="wp-card-top">
              ${avatarMarkup}
              <div class="wp-card-identity">
                <span class="wp-card-demo-tag">${badgeLabel}</span>
                <h3>${escapeHtml(walker.name)}</h3>
                <p class="wp-card-loc">
                  <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                  <span>${escapeHtml(walker.location)}</span>
                </p>
              </div>
            </div>

            <div class="wp-card-rating-row">
              ${ratingMarkup}
              <span class="wp-exp-pill">${walker.experienceYears}+ yrs exp</span>
            </div>

            <p class="wp-card-bio">${escapeHtml(walker.shortIntro)}</p>

            <div class="wp-card-meta">
              <span><i class="fa-solid fa-dog" aria-hidden="true"></i> ${escapeHtml(walker.breedsLabel)}</span>
              <span><i class="fa-solid fa-clock" aria-hidden="true"></i> ${escapeHtml(walker.availabilityText)}</span>
              <span><i class="fa-solid fa-language" aria-hidden="true"></i> ${escapeHtml(walker.languages.join(", "))}</span>
            </div>

            <div class="wp-card-tags">${tagsHtml}</div>

            <button type="button" class="button button-small wp-view-btn" data-walker-id="${escapeHtml(walker.id)}">
              <i class="fa-solid fa-id-card" aria-hidden="true"></i>
              <span>View Profile</span>
            </button>
          </article>
        `;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // 4. Search, Category Pills & Multi-Filter Logic
  // --------------------------------------------------------------------------
  function syncCategoryPills() {
    const sizeVal = filterPetSize?.value || "all";
    const serviceVal = filterService?.value || "all";

    catPills.forEach((pill) => {
      const pillSize = pill.getAttribute("data-quick-size") || "all";
      const pillService = pill.getAttribute("data-quick-service") || "all";
      const matches = pillSize === sizeVal && pillService === serviceVal;
      pill.classList.toggle("is-active", matches);
    });
  }

  function applyFilters() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const locVal = filterLocation?.value || "all";
    const expVal = filterExperience?.value || "all";
    const serviceVal = filterService?.value || "all";
    const sizeVal = filterPetSize?.value || "all";
    const availVal = filterAvailability?.value || "all";

    syncCategoryPills();

    const filtered = walkersList.filter((w) => {
      const matchesQuery =
        !query ||
        w.name.toLowerCase().includes(query) ||
        w.location.toLowerCase().includes(query) ||
        w.city.toLowerCase().includes(query) ||
        w.breedsLabel.toLowerCase().includes(query);

      const matchesLoc =
        locVal === "all" ||
        w.city.toLowerCase() === locVal.toLowerCase() ||
        w.location.toLowerCase().includes(locVal.toLowerCase());

      const matchesExp = expVal === "all" || w.experienceYears >= Number(expVal);
      const matchesService = serviceVal === "all" || w.services.includes(serviceVal);
      const matchesSize = sizeVal === "all" || w.preferredSizes.includes(sizeVal);
      const matchesAvail = availVal === "all" || w.availabilityTags.includes(availVal);

      return matchesQuery && matchesLoc && matchesExp && matchesService && matchesSize && matchesAvail;
    });

    renderWalkers(filtered);
  }

  function resetAllFilters() {
    if (searchInput) searchInput.value = "";
    if (filterLocation) filterLocation.value = "all";
    if (filterExperience) filterExperience.value = "all";
    if (filterService) filterService.value = "all";
    if (filterPetSize) filterPetSize.value = "all";
    if (filterAvailability) filterAvailability.value = "all";
    applyFilters();
  }

  catPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const sizeVal = pill.getAttribute("data-quick-size") || "all";
      const serviceVal = pill.getAttribute("data-quick-service") || "all";
      if (filterPetSize) filterPetSize.value = sizeVal;
      if (filterService) filterService.value = serviceVal;
      applyFilters();
    });
  });

  [searchInput, filterLocation, filterExperience, filterService, filterPetSize, filterAvailability].forEach(
    (el) => {
      if (!el) return;
      el.addEventListener("input", applyFilters);
      el.addEventListener("change", applyFilters);
    }
  );

  resetFiltersBtn?.addEventListener("click", resetAllFilters);
  emptyResetBtn?.addEventListener("click", resetAllFilters);

  // --------------------------------------------------------------------------
  // 5. Individual Walker Profile Modal & Demo Enquiry
  // --------------------------------------------------------------------------
  function openWalkerModal(walkerId) {
    const walker = walkersList.find((w) => w.id === walkerId);
    if (!walker || !modalBackdrop || !modalContent) return;

    const modalAvatar = walker.photo
      ? `<img src="${escapeHtml(walker.photo)}" alt="${escapeHtml(walker.name)}" class="wp-modal-avatar">`
      : `<div class="wp-card-avatar-fallback" style="width:88px;height:88px;font-size:2rem" aria-hidden="true"><i class="fa-solid fa-user"></i></div>`;

    const testimonialsHtml = walker.testimonials
      .map(
        (t) => `
        <div class="wp-testimonial-card">
          <p>"${escapeHtml(t.text)}"</p>
          <small>${escapeHtml(t.author)}</small>
        </div>
      `
      )
      .join("");

    modalContent.innerHTML = `
      <div class="wp-modal-header">
        ${modalAvatar}
        <div>
          <span class="wp-card-demo-tag">${walker.isSessionDemo ? "Session Demo Profile" : "Sample Demonstration Profile"}</span>
          <h2 id="modalWalkerName">${escapeHtml(walker.name)}</h2>
          <p class="wp-card-loc"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${escapeHtml(walker.location)} &bull; ${walker.experienceYears}+ Years Experience</p>
        </div>
      </div>

      <p>${escapeHtml(walker.fullBio)}</p>

      <div class="wp-modal-grid">
        <div class="wp-modal-fact">
          <strong>Services Offered</strong>
          <span>${escapeHtml(walker.services.join(", "))}</span>
        </div>
        <div class="wp-modal-fact">
          <strong>Types of Pets Handled</strong>
          <span>${escapeHtml(walker.petsHandled)}</span>
        </div>
        <div class="wp-modal-fact">
          <strong>Preferred Walking Duration</strong>
          <span>${escapeHtml(walker.preferredDuration)}</span>
        </div>
        <div class="wp-modal-fact">
          <strong>Availability &amp; Timings</strong>
          <span>${escapeHtml(walker.availabilityText)}</span>
        </div>
        <div class="wp-modal-fact">
          <strong>Service Area</strong>
          <span>${escapeHtml(walker.location)}</span>
        </div>
        <div class="wp-modal-fact">
          <strong>Languages Spoken</strong>
          <span>${escapeHtml(walker.languages.join(", "))}</span>
        </div>
      </div>

      <div class="wp-modal-section">
        <h3>Skills &amp; Specializations</h3>
        <div class="wp-card-tags">
          ${walker.skills.map((s) => `<span class="wp-tag">${escapeHtml(s)}</span>`).join("")}
        </div>
      </div>

      <div class="wp-modal-section">
        <h3>Sample Testimonials (Demonstration Only)</h3>
        ${testimonialsHtml}
      </div>

      <div class="wp-enquiry-box">
        <h3>Send a Demo Enquiry to ${escapeHtml(walker.name)}</h3>
        <p>Compose an enquiry with your pet's details. This static frontend validates and previews your enquiry without processing live bookings or payments.</p>
        <form class="wp-enquiry-form" id="modalEnquiryForm" novalidate>
          <input type="text" id="enquiryOwnerName" class="wp-input" placeholder="Your Full Name *" required>
          <input type="email" id="enquiryOwnerEmail" class="wp-input" placeholder="Your Email Address *" required>
          <textarea id="enquiryMessage" class="wp-input" rows="3" placeholder="Share your pet's breed, age, and preferred walk schedule *" required></textarea>
          <button type="submit" class="button button-small">
            <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
            <span>Preview Enquiry</span>
          </button>
          <div class="wp-enquiry-feedback" id="modalEnquiryFeedback" hidden></div>
        </form>
      </div>
    `;

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    closeModalBtn?.focus();

    const enquiryForm = document.getElementById("modalEnquiryForm");
    const feedbackBox = document.getElementById("modalEnquiryFeedback");
    enquiryForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const ownerName = document.getElementById("enquiryOwnerName")?.value.trim();
      const ownerEmail = document.getElementById("enquiryOwnerEmail")?.value.trim();
      const msg = document.getElementById("enquiryMessage")?.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ownerEmail || "");

      if (!ownerName || !emailValid || !msg) {
        if (feedbackBox) {
          feedbackBox.hidden = false;
          feedbackBox.innerHTML = `<strong style="color:var(--wp-error)">Please enter your name, a valid email address, and your enquiry message.</strong>`;
        }
        return;
      }

      if (feedbackBox) {
        feedbackBox.hidden = false;
        feedbackBox.innerHTML = `<strong>Demo Enquiry Prepared for ${escapeHtml(walker.name)}:</strong> Thank you, ${escapeHtml(ownerName)}. Because PetSathi is currently a frontend demonstration without live messaging servers, this enquiry has not been dispatched automatically.`;
      }
    });
  }

  function closeWalkerModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  profilesGrid?.addEventListener("click", (e) => {
    const btn = e.target.closest(".wp-view-btn");
    if (!btn) return;
    const walkerId = btn.getAttribute("data-walker-id");
    if (walkerId) openWalkerModal(walkerId);
  });

  closeModalBtn?.addEventListener("click", closeWalkerModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeWalkerModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
      closeWalkerModal();
    }
  });

  // --------------------------------------------------------------------------
  // 6. Photo Upload, Validation & Live Preview
  // --------------------------------------------------------------------------
  const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];
  const ALLOWED_EXTENSIONS = /\.(jpe?g|png|webp)$/i;
  const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

  function clearPhotoError() {
    photoUploadBox?.classList.remove("has-error");
    if (photoError) photoError.textContent = "";
  }

  function setPhotoError(msg) {
    photoUploadBox?.classList.add("has-error");
    if (photoError) photoError.textContent = msg;
  }

  function resetPhotoSelection() {
    uploadedPhotoDataUrl = "";
    if (photoInput) photoInput.value = "";
    if (photoPreviewImg) {
      photoPreviewImg.src = "";
      photoPreviewImg.hidden = true;
    }
    if (photoPlaceholder) photoPlaceholder.hidden = false;
    if (removePhotoBtn) removePhotoBtn.hidden = true;
    if (uploadBtnLabel) uploadBtnLabel.textContent = "Upload Profile Photo";
    if (selectedFileName) selectedFileName.textContent = "Default placeholder active";

    if (liveCardAvatar) {
      liveCardAvatar.src = "";
      liveCardAvatar.hidden = true;
    }
    if (liveCardPlaceholder) liveCardPlaceholder.hidden = false;
    clearPhotoError();
  }

  function handleSelectedImageFile(file) {
    if (!file) return;
    clearPhotoError();

    const validType = ALLOWED_MIME_TYPES.includes(file.type) || ALLOWED_EXTENSIONS.test(file.name);
    if (!validType) {
      setPhotoError("Unsupported file format. Please choose a JPG, JPEG, PNG, or WEBP image.");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setPhotoError("Image is larger than 2 MB. Please select a smaller photo.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      uploadedPhotoDataUrl = String(event.target?.result || "");
      if (photoPreviewImg && uploadedPhotoDataUrl) {
        photoPreviewImg.src = uploadedPhotoDataUrl;
        photoPreviewImg.hidden = false;
      }
      if (photoPlaceholder) photoPlaceholder.hidden = true;
      if (removePhotoBtn) removePhotoBtn.hidden = false;
      if (uploadBtnLabel) uploadBtnLabel.textContent = "Change Photo";
      if (selectedFileName) {
        const sizeKb = Math.round(file.size / 1024);
        selectedFileName.textContent = `Selected: ${file.name} (${sizeKb} KB)`;
      }

      if (liveCardAvatar && uploadedPhotoDataUrl) {
        liveCardAvatar.src = uploadedPhotoDataUrl;
        liveCardAvatar.hidden = false;
      }
      if (liveCardPlaceholder) liveCardPlaceholder.hidden = true;
    };
    reader.readAsDataURL(file);
  }

  triggerPhotoUploadBtn?.addEventListener("click", () => photoInput?.click());
  photoInput?.addEventListener("change", () => {
    const file = photoInput.files?.[0];
    if (file) handleSelectedImageFile(file);
  });
  removePhotoBtn?.addEventListener("click", resetPhotoSelection);

  if (photoUploadBox) {
    photoUploadBox.addEventListener("dragover", (e) => {
      e.preventDefault();
      photoUploadBox.classList.add("is-dragover");
    });
    photoUploadBox.addEventListener("dragleave", () => {
      photoUploadBox.classList.remove("is-dragover");
    });
    photoUploadBox.addEventListener("drop", (e) => {
      e.preventDefault();
      photoUploadBox.classList.remove("is-dragover");
      const file = e.dataTransfer?.files?.[0];
      if (file) handleSelectedImageFile(file);
    });
  }

  // --------------------------------------------------------------------------
  // 7. Live Card Preview Sync & Form Validation
  // --------------------------------------------------------------------------
  function getCheckedValues(name) {
    return Array.from(regForm?.querySelectorAll(`input[name="${name}"]:checked`) || []).map(
      (cb) => cb.value
    );
  }

  function updateLiveCardPreview() {
    if (liveCardName) {
      liveCardName.textContent = regFullName?.value.trim() || "Your Name";
    }
    if (liveCardLocation) {
      liveCardLocation.textContent = regLocation?.value.trim() || "Your City / Area";
    }
    if (liveCardBio) {
      liveCardBio.textContent =
        regIntro?.value.trim() ||
        "Your short introduction will appear here so pet owners can learn how you care for pets during walks.";
    }
    if (liveCardExp) {
      const exp = regExperience?.value;
      liveCardExp.textContent = exp ? `${exp}+ yrs` : "1+ yrs";
    }
    if (liveCardLang) {
      liveCardLang.textContent = regLanguages?.value.trim() || "English, Hindi";
    }
    if (liveCardAvail) {
      const days = getCheckedValues("days");
      const timing = regTimings?.value;
      if (days.length && timing) {
        liveCardAvail.textContent = `${days.join(", ")} • ${timing}`;
      } else if (days.length) {
        liveCardAvail.textContent = days.join(", ");
      } else if (timing) {
        liveCardAvail.textContent = timing;
      } else {
        liveCardAvail.textContent = "Flexible schedule";
      }
    }
    if (liveCardTags) {
      const services = getCheckedValues("services");
      const sizes = getCheckedValues("petSizes").map((s) => `${s} Breeds`);
      const combined = [...services.slice(0, 2), ...sizes.slice(0, 2)];
      liveCardTags.innerHTML = (combined.length ? combined : ["Daily Leash Walks", "Medium Breeds"])
        .map((t) => `<span class="wp-tag">${escapeHtml(t)}</span>`)
        .join("");
    }
  }

  regIntro?.addEventListener("input", () => {
    if (regIntroCount) regIntroCount.textContent = String(regIntro.value.length);
    updateLiveCardPreview();
  });

  regForm?.addEventListener("input", updateLiveCardPreview);
  regForm?.addEventListener("change", updateLiveCardPreview);

  function setGroupError(groupId, errorId, message) {
    const group = document.getElementById(groupId);
    const errEl = document.getElementById(errorId);
    if (!group || !errEl) return;

    if (message) {
      group.classList.add("has-error");
      errEl.textContent = message;
    } else {
      group.classList.remove("has-error");
      errEl.textContent = "";
    }
  }

  regForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameVal = (regFullName?.value || "").trim();
    const emailVal = (regEmail?.value || "").trim();
    const phoneVal = (regPhone?.value || "").trim();
    const locVal = (regLocation?.value || "").trim();
    const expVal = regExperience?.value || "";
    const timingsVal = regTimings?.value || "";
    const servicesVals = getCheckedValues("services");
    const sizeVals = getCheckedValues("petSizes");
    const dayVals = getCheckedValues("days");
    const langVal = (regLanguages?.value || "").trim();
    const introVal = (regIntro?.value || "").trim();
    const skillsVal = (regSkills?.value || "").trim();

    let hasError = false;

    if (nameVal.length < 2) {
      setGroupError("groupRegName", "regNameError", "Please enter your full name (at least 2 characters).");
      hasError = true;
    } else {
      setGroupError("groupRegName", "regNameError", "");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
      setGroupError("groupRegEmail", "regEmailError", "Please enter a valid email address.");
      hasError = true;
    } else {
      setGroupError("groupRegEmail", "regEmailError", "");
    }

    if (!/^[+\d\s()-]{8,16}$/.test(phoneVal)) {
      setGroupError("groupRegPhone", "regPhoneError", "Please enter a valid mobile number (8–15 digits).");
      hasError = true;
    } else {
      setGroupError("groupRegPhone", "regPhoneError", "");
    }

    if (locVal.length < 2) {
      setGroupError("groupRegLocation", "regLocationError", "Please enter your city or neighbourhood.");
      hasError = true;
    } else {
      setGroupError("groupRegLocation", "regLocationError", "");
    }

    if (!expVal) {
      setGroupError("groupRegExperience", "regExperienceError", "Please select your walking experience.");
      hasError = true;
    } else {
      setGroupError("groupRegExperience", "regExperienceError", "");
    }

    if (!timingsVal) {
      setGroupError("groupRegTimings", "regTimingsError", "Please choose your preferred timings.");
      hasError = true;
    } else {
      setGroupError("groupRegTimings", "regTimingsError", "");
    }

    if (!servicesVals.length) {
      setGroupError("groupRegServices", "regServicesError", "Select at least one service you offer.");
      hasError = true;
    } else {
      setGroupError("groupRegServices", "regServicesError", "");
    }

    if (!sizeVals.length) {
      setGroupError("groupRegSizes", "regSizesError", "Select at least one preferred pet size.");
      hasError = true;
    } else {
      setGroupError("groupRegSizes", "regSizesError", "");
    }

    if (!dayVals.length) {
      setGroupError("groupRegDays", "regDaysError", "Select at least one available day.");
      hasError = true;
    } else {
      setGroupError("groupRegDays", "regDaysError", "");
    }

    if (!langVal) {
      setGroupError("groupRegLanguages", "regLanguagesError", "Please list the languages you speak.");
      hasError = true;
    } else {
      setGroupError("groupRegLanguages", "regLanguagesError", "");
    }

    if (introVal.length < 20) {
      setGroupError("groupRegIntro", "regIntroError", "Please write at least 20 characters introducing yourself.");
      hasError = true;
    } else {
      setGroupError("groupRegIntro", "regIntroError", "");
    }

    if (hasError) {
      regForm.querySelector(".has-error input, .has-error select, .has-error textarea")?.focus();
      return;
    }

    const availTags = [];
    if (dayVals.some((d) => ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(d))) availTags.push("Weekdays");
    if (dayVals.some((d) => ["Sat", "Sun"].includes(d))) availTags.push("Weekends");
    if (timingsVal.includes("Morning")) availTags.push("Morning");
    if (timingsVal.includes("Evening")) availTags.push("Evening");

    const newSessionWalker = {
      id: `session-${Date.now()}`,
      name: nameVal,
      city: locVal,
      location: locVal,
      photo: uploadedPhotoDataUrl,
      experienceYears: Number(expVal),
      shortIntro: introVal,
      fullBio: introVal,
      preferredSizes: sizeVals,
      breedsLabel: `${sizeVals.join(", ")} Breeds`,
      petsHandled: `Dogs (${sizeVals.join(", ")} sizes)`,
      preferredDuration: "30 mins / 45 mins",
      services: servicesVals,
      availabilityTags: availTags,
      availabilityText: `${dayVals.join(", ")} • ${timingsVal}`,
      languages: langVal.split(",").map((l) => l.trim()).filter(Boolean),
      rating: "Demo",
      sampleReviews: 0,
      skills: skillsVal
        ? skillsVal.split(",").map((s) => s.trim()).filter(Boolean)
        : ["Leash Safety", "Attentive Pet Care"],
      testimonials: [
        {
          author: "Session Preview Note",
          text: "No reviews yet—this profile was created during the current browser session as a frontend preview."
        }
      ],
      isSessionDemo: true
    };

    walkersList = [newSessionWalker, ...walkersList];
    resetAllFilters();

    regForm.hidden = true;
    if (regSuccessBanner) {
      regSuccessBanner.hidden = false;
      if (regSuccessText) {
        regSuccessText.innerHTML = `Thank you, <strong>${escapeHtml(nameVal)}</strong>! Your walker profile preview is now visible in the directory above for this browser session. <strong>Note:</strong> Permanent registration storage requires backend integration.`;
      }
      regSuccessBanner.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  resetRegistrationBtn?.addEventListener("click", () => {
    regForm?.reset();
    resetPhotoSelection();
    if (regIntroCount) regIntroCount.textContent = "0";
    updateLiveCardPreview();
    if (regSuccessBanner) regSuccessBanner.hidden = true;
    if (regForm) regForm.hidden = false;
    regFullName?.focus();
  });

  // --------------------------------------------------------------------------
  // 8. FAQ Accordion & Quick Navigation Active State
  // --------------------------------------------------------------------------
  const accordionItems = document.querySelectorAll("#walkerFaqAccordion .wp-accordion-item");
  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".wp-accordion-trigger");
    const panel = item.querySelector(".wp-accordion-panel");
    trigger?.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      accordionItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".wp-accordion-trigger")?.setAttribute("aria-expanded", "false");
        const otherPanel = other.querySelector(".wp-accordion-panel");
        if (otherPanel) otherPanel.hidden = true;
      });
      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        if (panel) panel.hidden = false;
      }
    });
  });

  const quickTabs = document.querySelectorAll(".wp-quick-nav .wp-quick-tab");
  quickTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      quickTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });

  // --------------------------------------------------------------------------
  // 9. Utility
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Initial render
  renderWalkers(walkersList);
});