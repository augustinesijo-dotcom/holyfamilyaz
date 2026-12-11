const slides = [...document.querySelectorAll(".hero-slide")];
const dots = [...document.querySelectorAll(".hero-dots span")];
const PHOTO_PREFIX = "holy-family-photo:";
const photoKeys = ["logo", "parish", ...Array.from({ length: 10 }, (_, index) => `parish-${index + 1}`)];

function createAboutPopup() {
  const panel = document.createElement("div");
  panel.className = "about-popup";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "about-popup-title");
  panel.setAttribute("aria-hidden", "true");
  panel.innerHTML = `
    <div class="about-popup-inner">
      <h2 id="about-popup-title">Welcome!</h2>
      <p>Thank you for responding to Our Lord’s invitation to follow Him here at Holy Family. Here you will find out what it means to be an intentional disciple of Our Lord—what it means to be Catholic. As a valued parishioner of Holy Family Church, you will be able to live the faith well and share it with others.</p>
      <div class="about-popup-columns">
        <div>
          <h3>Parish Information</h3>
          <ul>
            <li><a href="services.html">Mass &amp; Confession Times</a></li>
            <li><a href="about.html">Holy Family Complex</a></li>
            <li><a href="about.html">Parish History</a></li>
            <li><a href="about.html">Patron Saints</a></li>
            <li><a href="giving.html">Finance Committee</a></li>
            <li><a href="council.html">Parish Council</a></li>
          </ul>
        </div>
        <div>
          <h3>Registration &amp; Events</h3>
          <ul>
            <li><a href="events.html">Bulletin</a></li>
            <li><a href="contact.html">Parish Registration</a></li>
            <li><a href="contact.html">Hall Rental</a></li>
            <li><a href="contact.html">Videos</a></li>
          </ul>
        </div>
      </div>
    </div>`;
  const header = document.querySelector(".site-header");
  (header || document.body).appendChild(panel);
  panel.addEventListener("click", (event) => {
    if (!event.target.closest("a")) {
      window.location.assign("index.html");
    }
  });
  return panel;
}

const aboutPopup = createAboutPopup();

document.querySelectorAll('a[href="about.html"]').forEach((link) => {
  if (link.textContent.trim() !== "About") return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (aboutPopup.getAttribute("aria-hidden") === "true") {
      aboutPopup.setAttribute("aria-hidden", "false");
      aboutPopup.classList.add("open");
      link.setAttribute("aria-expanded", "true");
    } else {
      if (/index\.html$|\/$/.test(window.location.pathname)) {
        window.location.reload();
      } else {
        window.location.assign("index.html");
      }
    }
  });

});

function wireRegistrationForm(form) {
  if (!form || form.dataset.registrationBound === "true") return;
  form.dataset.registrationBound = "true";
  const status = form.querySelector(".registration-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const lines = [...data.entries()].map(([key, value]) => `${key.replaceAll("_", " ").toUpperCase()}: ${value}`);
    const subject = encodeURIComponent("New Catholic Parish Registration");
    const body = encodeURIComponent(lines.join("\n"));
    if (status) status.textContent = "Opening your email application...";
    window.location.href = `mailto:TBD@syromalabaraz.org?subject=${subject}&body=${body}`;
  });
}

function createNewPopup() {
  const panel = document.createElement("div");
  panel.className = "new-popup";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "new-popup-title");
  panel.setAttribute("aria-hidden", "true");
  panel.innerHTML = `
    <div class="new-popup-inner">
      <div class="welcome-popup-grid">
        <div class="welcome-popup-main">
          <p class="eyebrow">Welcome</p>
          <h2 id="new-popup-title">Thank you for your interest in our parish!</h2>
          <p>Whether you’re visiting us for a brief time, looking for a new parish home, returning to the practice of your Catholic faith, or interested in finding out more about the Catholic Church, we’re happy to have you here.</p>
        </div>
        <aside class="welcome-popup-side">
          <h3>Welcome to Holy Family</h3>
          <p>Explore our parish welcome, learn about our community, and begin your registration application.</p>
          <a class="welcome-link" href="welcome.html"><strong>Welcome Message from the Pastor</strong><span>Read our parish welcome →</span></a>
          <a class="welcome-link" href="registration.html"><strong>Submit the Application</strong><span>Begin Catholic parish registration →</span></a>
        </aside>
      </div>
    </div>`;

  const header = document.querySelector(".site-header");
  (header || document.body).appendChild(panel);
  panel.addEventListener("click", (event) => {
    if (!event.target.closest("a, form, input, label, button")) {
      window.location.assign("index.html");
    }
  });
  wireRegistrationForm(panel.querySelector("[data-registration-form]"));
  return panel;
}

const newPopup = createNewPopup();
document.querySelectorAll("[data-registration-form]").forEach(wireRegistrationForm);

document.querySelectorAll('a[href="i-am-new.html"]').forEach((link) => {
  if (link.textContent.trim() !== "I Am New") return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (newPopup.getAttribute("aria-hidden") === "true") {
      newPopup.setAttribute("aria-hidden", "false");
      newPopup.classList.add("open");
      link.setAttribute("aria-expanded", "true");
    } else {
      window.location.assign("index.html");
    }
  });
});

function createHowPopup() {
  const panel = document.createElement("div");
  panel.className = "how-popup";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "how-popup-title");
  panel.setAttribute("aria-hidden", "true");
  panel.innerHTML = `
    <div class="how-popup-inner">
      <p class="eyebrow">Parish Guidance</p>
      <h2 id="how-popup-title">How Do I?</h2>
      <p>Choose a sacramental or parish preparation topic to see the next steps.</p>
      <div class="how-popup-links">
        <a href="baptism.html"><strong>How do I get my child baptized?</strong><span>Learn about baptism preparation →</span></a>
        <a href="holy-communion.html"><strong>How do I prepare for Holy Communion?</strong><span>Our church or a home church in India →</span></a>
        <a href="marriage.html"><strong>How do I get married in our church?</strong><span>Our church or a home church in India →</span></a>
        <a href="funeral.html"><strong>How do I prepare for a funeral?</strong><span>Pastoral and parish preparation →</span></a>
      </div>
    </div>`;

  const header = document.querySelector(".site-header");
  (header || document.body).appendChild(panel);
  panel.addEventListener("click", (event) => {
    if (!event.target.closest("a")) {
      window.location.assign("index.html");
    }
  });
  return panel;
}

const howPopup = createHowPopup();

document.querySelectorAll('a[href="how-do-i.html"]').forEach((link) => {
  if (link.textContent.trim() !== "How Do I?") return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (howPopup.getAttribute("aria-hidden") === "true") {
      howPopup.setAttribute("aria-hidden", "false");
      howPopup.classList.add("open");
      link.setAttribute("aria-expanded", "true");
    } else {
      window.location.assign("index.html");
    }
  });
});

function applySavedPhotos() {
  try {
    document.querySelectorAll("[data-photo]").forEach((element) => {
      const key = element.dataset.photo;
      const image = localStorage.getItem(PHOTO_PREFIX + key);
      if (!image) return;

      element.style.setProperty("--photo-image", `url("${image}")`);
      element.classList.add("photo-loaded");
    });
    const logo = localStorage.getItem(PHOTO_PREFIX + "logo");
    if (logo) {
      document.querySelectorAll(".brand-logo").forEach((element) => {
        element.src = logo;
      });
    }
  } catch (error) {
    console.warn("Saved pictures are unavailable:", error);
  }
}

applySavedPhotos();

if (slides.length > 1) {
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove("active");
    dots[current]?.classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
    dots[current]?.classList.add("active");
  }, 5000);
}

function resizePhoto(file, maxWidth = 1200, maxHeight = 675) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected picture."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("The selected file is not a valid picture."));
      image.onload = () => {
        const scale = Math.min(1, maxWidth / image.width, maxHeight / image.height);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

const manager = document.querySelector("[data-photo-manager]");

if (manager) {
  const status = manager.querySelector(".manager-status");
  const inputs = [...manager.querySelectorAll("input[type=file]")];

  inputs.forEach((input) => {
    const key = input.dataset.photoKey;
    const preview = manager.querySelector(`[data-preview="${key}"]`);
    const saved = localStorage.getItem(PHOTO_PREFIX + key);
    if (saved) preview.innerHTML = `<img src="${saved}" alt="Current ${key} picture">`;

    input.addEventListener("change", () => {
      const file = input.files[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        status.textContent = "Please select a JPG, PNG, or WebP picture.";
        status.className = "manager-status error";
        input.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        preview.innerHTML = `<img src="${reader.result}" alt="Preview for ${key}">`;
      };
      reader.readAsDataURL(file);
      status.textContent = "";
    });
  });

  manager.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.className = "manager-status";
    status.textContent = "Preparing pictures...";

    try {
      for (const input of inputs) {
        const file = input.files[0];
        if (!file) continue;
        const resized = await resizePhoto(file);
        localStorage.setItem(PHOTO_PREFIX + input.dataset.photoKey, resized);
      }
      status.textContent = "Pictures saved. Return to the homepage to view them.";
    } catch (error) {
      status.textContent = error.message || "Pictures could not be saved.";
      status.className = "manager-status error";
    }
  });

  manager.querySelector("[data-reset-photos]").addEventListener("click", () => {
    photoKeys.forEach((key) => localStorage.removeItem(PHOTO_PREFIX + key));
    inputs.forEach((input) => { input.value = ""; });
    manager.querySelectorAll("[data-preview]").forEach((preview) => {
      preview.textContent = "No picture selected";
    });
    status.textContent = "Saved pictures removed.";
    status.className = "manager-status";
  });
}
