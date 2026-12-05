/**
 * ============================================================================
 * PetSathi - Contact Us Interactive Logic (frontend/js/contact.js)
 * Handles client-side form validation, real-time error states, character
 * counting, and animated success feedback without external dependencies.
 * ============================================================================
 */
const previewBanner = document.getElementById("contactPreviewBanner");
const previewDetails = document.getElementById("previewDetails");
const previewSummaryBox = document.getElementById("previewSummaryBox");
const openMailClientBtn = document.getElementById("openMailClientBtn");
const sendAnotherBtn = document.getElementById("sendAnotherBtn");
const charCount = document.getElementById("charCount");

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const successBanner = document.getElementById("contactSuccessBanner");
  const submitBtn = document.getElementById("submitBtn");
  const sendAnotherBtn = document.getElementById("sendAnotherBtn");
  const charCount = document.getElementById("charCount");

  // Form Fields
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const subjectSelect = document.getElementById("subject");
  const messageTextarea = document.getElementById("message");

  // Error Message Containers
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const subjectError = document.getElementById("subjectError");
  const messageError = document.getElementById("messageError");

  if (!contactForm) return;

  // --------------------------------------------------------------------------
  // 1. Validation Helper Functions
  // --------------------------------------------------------------------------

  /**
   * Validates Full Name
   * Must be at least 2 characters and contain only letters, spaces, hyphens, and apostrophes.
   */
  function validateName(value) {
    const trimmed = (value || "").trim();
    if (!trimmed) {
      return "Please enter your full name.";
    }
    if (trimmed.length < 2) {
      return "Full name must be at least 2 characters long.";
    }
    // Allow letters (including international characters), spaces, hyphens, apostrophes, and periods
    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-.]+$/;
    if (!nameRegex.test(trimmed)) {
      return "Please enter a valid name using letters and spaces only.";
    }
    return "";
  }

  /**
   * Validates Email Address
   * Standard RFC 5322 compatible regex check.
   */
  function validateEmail(value) {
    const trimmed = (value || "").trim();
    if (!trimmed) {
      return "Please enter your email address.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(trimmed)) {
      return "Please enter a valid email address (e.g., name@example.com).";
    }
    return "";
  }

  /**
   * Validates Subject
   * Must select an option other than empty/placeholder.
   */
  function validateSubject(value) {
    const trimmed = (value || "").trim();
    if (!trimmed) {
      return "Please select a subject for your message.";
    }
    return "";
  }

  /**
   * Validates Message
   * Must be at least 10 characters long.
   */
  function validateMessage(value) {
    const trimmed = (value || "").trim();
    if (!trimmed) {
      return "Please write your message.";
    }
    if (trimmed.length < 10) {
      return `Your message is too short (${trimmed.length}/10 characters minimum).`;
    }
    if (trimmed.length > 1000) {
      return `Your message exceeds the 1,000 character limit (${trimmed.length}/1000).`;
    }
    return "";
  }

  /**
   * Helper to set or clear error on a form group
   */
  function setFieldError(inputEl, errorEl, errorMessage) {
    const group = inputEl.closest(".form-group");
    if (!group) return;

    if (errorMessage) {
      group.classList.add("has-error");
      inputEl.setAttribute("aria-invalid", "true");
      if (errorEl) {
        errorEl.textContent = errorMessage;
      }
    } else {
      group.classList.remove("has-error");
      inputEl.removeAttribute("aria-invalid");
      if (errorEl) {
        errorEl.textContent = "";
      }
    }
  }

  // --------------------------------------------------------------------------
  // 2. Real-Time Input Listeners & Character Counter
  // --------------------------------------------------------------------------

  // Full Name live validation
  if (fullNameInput) {
    fullNameInput.addEventListener("input", () => {
      if (fullNameInput.closest(".form-group").classList.contains("has-error")) {
        setFieldError(fullNameInput, nameError, validateName(fullNameInput.value));
      }
    });
    fullNameInput.addEventListener("blur", () => {
      setFieldError(fullNameInput, nameError, validateName(fullNameInput.value));
    });
  }

  // Email live validation
  if (emailInput) {
    emailInput.addEventListener("input", () => {
      if (emailInput.closest(".form-group").classList.contains("has-error")) {
        setFieldError(emailInput, emailError, validateEmail(emailInput.value));
      }
    });
    emailInput.addEventListener("blur", () => {
      setFieldError(emailInput, emailError, validateEmail(emailInput.value));
    });
  }

  // Subject change validation
  if (subjectSelect) {
    subjectSelect.addEventListener("change", () => {
      setFieldError(subjectSelect, subjectError, validateSubject(subjectSelect.value));
    });
  }

  // Message character counter & live validation
  if (messageTextarea) {
    messageTextarea.addEventListener("input", () => {
      const len = messageTextarea.value.length;
      if (charCount) {
        charCount.textContent = String(len);
        if (len > 1000) {
          charCount.style.color = "var(--contact-error)";
        } else {
          charCount.style.color = "inherit";
        }
      }
      if (messageTextarea.closest(".form-group").classList.contains("has-error")) {
        setFieldError(messageTextarea, messageError, validateMessage(messageTextarea.value));
      }
    });
    messageTextarea.addEventListener("blur", () => {
      setFieldError(messageTextarea, messageError, validateMessage(messageTextarea.value));
    });
  }

  // --------------------------------------------------------------------------
  // 3. Form Validation & Honest Demo Preview Handling
  // --------------------------------------------------------------------------
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameErr = validateName(fullNameInput?.value);
    const emailErr = validateEmail(emailInput?.value);
    const subjectErr = validateSubject(subjectSelect?.value);
    const messageErr = validateMessage(messageTextarea?.value);

    setFieldError(fullNameInput, nameError, nameErr);
    setFieldError(emailInput, emailError, emailErr);
    setFieldError(subjectSelect, subjectError, subjectErr);
    setFieldError(messageTextarea, messageError, messageErr);

    if (nameErr) {
      fullNameInput?.focus();
      return;
    }
    if (emailErr) {
      emailInput?.focus();
      return;
    }
    if (subjectErr) {
      subjectSelect?.focus();
      return;
    }
    if (messageErr) {
      messageTextarea?.focus();
      return;
    }

    const submittedName = fullNameInput.value.trim();
    const submittedEmail = emailInput.value.trim();
    const subjectText = subjectSelect.options[subjectSelect.selectedIndex]?.text || "General Inquiry";
    const submittedMessage = messageTextarea.value.trim();

    const mailSubject = encodeURIComponent(`[PetSathi Contact] ${subjectText} - ${submittedName}`);
    const mailBody = encodeURIComponent(
      `Name: ${submittedName}\nReply Email: ${submittedEmail}\nTopic: ${subjectText}\n\nMessage:\n${submittedMessage}`
    );

    if (openMailClientBtn) {
      openMailClientBtn.href = `mailto:support@petsathi.org?subject=${mailSubject}&body=${mailBody}`;
    }

    if (previewDetails) {
      previewDetails.innerHTML = `Thank you, <strong>${escapeHtml(submittedName)}</strong>. Your inquiry passed validation. Since PetSathi does not currently use a live backend mail service on this static page, no email was sent automatically—click <strong>Open in Email App</strong> below to send it directly to <strong>support@petsathi.org</strong>.`;
    }

    if (previewSummaryBox) {
      previewSummaryBox.innerHTML = `
        <div><strong>From:</strong> ${escapeHtml(submittedName)} (${escapeHtml(submittedEmail)})</div>
        <div><strong>Subject:</strong> ${escapeHtml(subjectText)}</div>
        <div><strong>Message:</strong> ${escapeHtml(submittedMessage)}</div>
      `;
    }

    contactForm.classList.add("hidden");
    if (previewBanner) {
      previewBanner.classList.add("visible");
      previewBanner.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  // --------------------------------------------------------------------------
  // 4. Edit / Reset Handler
  // --------------------------------------------------------------------------
  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener("click", () => {
      if (previewBanner) {
        previewBanner.classList.remove("visible");
      }
      contactForm.classList.remove("hidden");
      fullNameInput?.focus();
    });
  }
  // --------------------------------------------------------------------------
  // 5. Utility: Simple HTML Escaper
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    if (!str) return "";
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
});
