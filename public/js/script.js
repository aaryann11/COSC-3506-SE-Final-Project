// Client-side helpers for every page (loaded at the end of layouts/boilerplate.ejs).
(() => {
  "use strict";

  const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png"];
  const MAX_IMAGE_MB = 10;

  // Required text fields must contain more than just spaces.
  const checkNotBlank = (field) => {
    field.setCustomValidity(field.value.trim() === "" ? "This field is required." : "");
  };

  // 1. Bootstrap form validation: block submit and show feedback on invalid fields.
  document.querySelectorAll("form.needs-validation").forEach((form) => {
    const textFields = form.querySelectorAll('input[type="text"][required], textarea[required]');
    textFields.forEach((field) => field.addEventListener("input", () => checkNotBlank(field)));

    form.addEventListener("submit", (event) => {
      textFields.forEach(checkNotBlank);

      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      } else {
        // Uploads can take a few seconds: stop a double click from submitting twice.
        const button = form.querySelector('button[type="submit"]');
        if (button) {
          button.disabled = true;
          button.insertAdjacentHTML("beforeend", ' <span class="spinner-border spinner-border-sm ms-1" aria-hidden="true"></span>');
        }
      }
      form.classList.add("was-validated");
    });
  });

  // Re-enable submit buttons if the user comes back to the page with the Back button.
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    document.querySelectorAll('form button[type="submit"]:disabled').forEach((button) => {
      button.disabled = false;
      button.querySelector(".spinner-border")?.remove();
    });
  });

  // 2. Image inputs: check the file type and size, then preview the chosen image.
  document.querySelectorAll('input[type="file"][data-preview]').forEach((input) => {
    const preview = document.querySelector(input.dataset.preview);

    input.addEventListener("change", () => {
      const file = input.files[0];
      let message = "";
      if (file && !ALLOWED_IMAGE_TYPES.includes(file.type)) {
        message = "Please choose a JPG or PNG image.";
      } else if (file && file.size > MAX_IMAGE_MB * 1024 * 1024) {
        message = `Image must be ${MAX_IMAGE_MB} MB or smaller.`;
      }
      input.setCustomValidity(message);

      if (!preview) return;
      if (preview.src.startsWith("blob:")) URL.revokeObjectURL(preview.src);
      if (file && !message) {
        preview.src = URL.createObjectURL(file);
        preview.classList.remove("d-none");
      } else if (preview.dataset.originalSrc) {
        // Edit form: fall back to the listing's current photo.
        preview.src = preview.dataset.originalSrc;
      } else {
        preview.classList.add("d-none");
      }
    });
  });
})();
