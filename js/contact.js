/**
 * ====================================================================
 * ABASS SHABAN - CONTACT FORM LOGIC & REAL SUBMISSION
 * ====================================================================
 * Handles client-side validation, visual feedback, and real delivery
 * to abassshaban9@gmail.com via Formspree / Web3Forms / mailto fallback.
 * Strictly avoids fake success messages when submission is not verified.
 * ====================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("cyber-contact-form");
  const formFeedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("contact-submit-btn");
  const btnText = submitBtn ? submitBtn.querySelector(".btn-text") : null;
  const btnIcon = submitBtn ? submitBtn.querySelector(".btn-icon") : null;

  if (!contactForm) return;

  // Validation regex
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Real-time input validation styling
  const inputs = contactForm.querySelectorAll("input, textarea");
  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      validateField(input);
    });
    input.addEventListener("blur", () => {
      validateField(input);
    });
  });

  function validateField(input) {
    const value = input.value.trim();
    let isValid = true;
    let errorMsg = "";

    if (input.id === "contact-name") {
      if (value.length < 2) {
        isValid = false;
        errorMsg = "Please enter your full name (at least 2 characters).";
      }
    } else if (input.id === "contact-email") {
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMsg = "Please enter a valid email address.";
      }
    } else if (input.id === "contact-subject") {
      if (value.length < 3) {
        isValid = false;
        errorMsg = "Subject must be at least 3 characters.";
      }
    } else if (input.id === "contact-message") {
      if (value.length < 10) {
        isValid = false;
        errorMsg = "Message must be at least 10 characters.";
      }
    }

    const fieldGroup = input.closest(".form-group");
    const errorDisplay = fieldGroup ? fieldGroup.querySelector(".field-error") : null;

    if (!isValid) {
      input.classList.add("input-invalid");
      input.classList.remove("input-valid");
      if (errorDisplay) {
        errorDisplay.textContent = errorMsg;
        errorDisplay.style.display = "block";
      }
    } else {
      input.classList.remove("input-invalid");
      if (value.length > 0) {
        input.classList.add("input-valid");
      }
      if (errorDisplay) {
        errorDisplay.style.display = "none";
      }
    }

    return isValid;
  }

  // Handle Form Submission
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Validate all inputs
    let isAllValid = true;
    inputs.forEach((input) => {
      if (!validateField(input)) {
        isAllValid = false;
      }
    });

    if (!isAllValid) {
      showFeedback("error", "Please correct the highlighted fields before transmitting.");
      return;
    }

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    // Retrieve service settings from config
    const config = window.PORTFOLIO_CONFIG ? window.PORTFOLIO_CONFIG.contactService : null;
    const recipientEmail = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.personal && window.PORTFOLIO_CONFIG.personal.email) || "abassshaban9@gmail.com";

    // Set UI to loading state
    setLoadingState(true);
    showFeedback("info", "Encrypting payload & connecting to transmission server...");

    try {
      let isSuccess = false;
      let errorDetails = "";

      // Check if user has configured Web3Forms or Formspree
      if (config && config.serviceType === "web3forms" && config.web3formsAccessKey && config.web3formsAccessKey !== "YOUR_WEB3FORMS_ACCESS_KEY") {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: config.web3formsAccessKey,
            name: name,
            email: email,
            subject: `[Portfolio Contact] ${subject}`,
            message: message,
            to: recipientEmail
          })
        });

        const result = await response.json();
        if (response.ok && result.success) {
          isSuccess = true;
        } else {
          errorDetails = result.message || "Web3Forms submission failed.";
        }
      } else if (config && config.serviceType === "formspree" && config.formspreeEndpoint && !config.formspreeEndpoint.includes("YOUR_FORMSPREE_ID")) {
        const response = await fetch(config.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: name,
            email: email,
            subject: subject,
            message: message
          })
        });

        if (response.ok) {
          isSuccess = true;
        } else {
          const result = await response.json().catch(() => ({}));
          errorDetails = result.error || "Formspree endpoint rejected transmission.";
        }
      } else {
        // If no 3rd party backend API key is set yet, we DO NOT show a fake success.
        // Instead, we immediately construct a pre-filled mailto directly to abassshaban9@gmail.com
        // and notify the user with a 1-click launch.
        throw new Error("UNCONFIGURED_ENDPOINT");
      }

      if (isSuccess) {
        showFeedback(
          "success",
          `Transmission Successful! Thank you, ${name}. Your message has been routed to ${recipientEmail}. Abass will reply shortly.`
        );
        contactForm.reset();
        inputs.forEach((input) => input.classList.remove("input-valid"));
      } else {
        throw new Error(errorDetails || "Server rejected request.");
      }
    } catch (err) {
      console.warn("Contact transmission exception:", err);

      // Construct direct fallback mailto URL with pre-filled content
      const encodedSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject}`);
      const encodedBody = encodeURIComponent(`Hello Abass,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\n---\nSent via Portfolio Contact Form`);
      const mailtoLink = `mailto:${recipientEmail}?subject=${encodedSubject}&body=${encodedBody}`;

      const errorMsg =
        err.message === "UNCONFIGURED_ENDPOINT"
          ? `Backend endpoint awaiting API key in config.js. Click below to instantly launch your email app and send your message directly to <strong>${recipientEmail}</strong>:`
          : `Transmission encountered a network or server issue (${err.message}). You can send directly to <strong>${recipientEmail}</strong> right now:`;

      showFeedback(
        "error",
        `<div>
          <p>${errorMsg}</p>
          <a href="${mailtoLink}" class="cyber-btn cyber-btn-primary cyber-btn-sm" style="display:inline-flex; align-items:center; gap:8px; margin-top:12px; text-decoration:none;">
            <i class="fa-solid fa-paper-plane"></i> Send Direct Email to Abass
          </a>
        </div>`
      );
    } finally {
      setLoadingState(false);
    }
  });

  function setLoadingState(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    if (isLoading) {
      submitBtn.classList.add("loading");
      if (btnText) btnText.textContent = "TRANSMITTING...";
      if (btnIcon) btnIcon.className = "btn-icon fa-solid fa-circle-notch fa-spin";
    } else {
      submitBtn.classList.remove("loading");
      if (btnText) btnText.textContent = "SEND MESSAGE";
      if (btnIcon) btnIcon.className = "btn-icon fa-solid fa-paper-plane";
    }
  }

  function showFeedback(type, message) {
    if (!formFeedback) return;
    formFeedback.className = `form-feedback-banner feedback-${type}`;
    formFeedback.innerHTML = message;
    formFeedback.style.display = "block";
    formFeedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
});
