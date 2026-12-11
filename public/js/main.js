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

const howDetails = {
  "baptism.html": {
    title: "How do I get my child baptized?",
    intro: "We welcome families preparing for the Sacrament of Baptism.",
    items: [
      "Contact the parish office before choosing a baptism date.",
      "Confirm the child’s legal name and birth information.",
      "Discuss godparent requirements and preparation sessions.",
      "Ask about certificates if the child is baptized at a home church in India."
    ]
  },
  "holy-communion.html": {
    title: "How do I prepare for Holy Communion?",
    intro: "Preparation for First Holy Communion at our church or a home church in India.",
    items: [
      "At Holy Family, contact the parish for catechism enrollment and schedule.",
      "For a home church in India, contact that parish for its preparation program.",
      "Ask which baptism and parish records are required.",
      "Confirm the receiving parish before completing preparation."
    ]
  },
  "marriage.html": {
    title: "How do I get married in our church?",
    intro: "Marriage preparation at Holy Family or at a home church in India.",
    items: [
      "Contact the parish as early as possible before choosing a wedding date.",
      "Discuss the preparation process and required documents.",
      "For a home church in India, ask about local requirements and records.",
      "Confirm the role of both parishes before the wedding."
    ]
  },
  "funeral.html": {
    title: "How do I prepare for a funeral?",
    intro: "Our parish offers pastoral support and help planning a Catholic funeral.",
    items: [
      "Call the parish office as soon as possible.",
      "Provide the deceased person’s name and family contact.",
      "Share the funeral home, cemetery, and preferred date when known.",
      "Discuss readings, music, family participation, and pastoral needs."
    ]
  }
};

function closeHowPopups() {
  howPopup.setAttribute("aria-hidden", "true");
  howPopup.classList.remove("open");
  aboutPopup.setAttribute("aria-hidden", "true");
  aboutPopup.classList.remove("open");
  newPopup.setAttribute("aria-hidden", "true");
  newPopup.classList.remove("open");
  document.querySelectorAll(".how-detail-popup").forEach((panel) => {
    panel.setAttribute("aria-hidden", "true");
    panel.classList.remove("open");
  });
}

function createHowDetailPopup(page, detail) {
  const panel = document.createElement("div");
  panel.className = "how-detail-popup";
  panel.dataset.page = page;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", `how-detail-${page.replace(".html", "")}`);
  panel.setAttribute("aria-hidden", "true");
  panel.innerHTML = `
    <div class="how-detail-inner">
      <p class="eyebrow">How Do I?</p>
      <h2 id="how-detail-${page.replace(".html", "")}">${detail.title}</h2>
      <p>${detail.intro}</p>
      <ul>${detail.items.map((item) => `<li>${item}</li>`).join("")}</ul>
      <div class="how-detail-actions">
        <a class="button" href="${page}">Open Full Page</a>
        <a class="text-link" href="contact.html">Contact the Parish →</a>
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

const howDetailPopups = Object.fromEntries(
  Object.entries(howDetails).map(([page, detail]) => [page, createHowDetailPopup(page, detail)])
);

howPopup.addEventListener("click", (event) => {
  const option = event.target.closest(".how-popup-links a");
  if (!option) return;
  event.preventDefault();
  const page = option.getAttribute("href");
  closeHowPopups();
  const detail = howDetailPopups[page];
  detail.setAttribute("aria-hidden", "false");
  detail.classList.add("open");
});

document.querySelectorAll('a[href="how-do-i.html"]').forEach((link) => {
  if (link.textContent.trim() !== "How Do I?") return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (howPopup.getAttribute("aria-hidden") === "true") {
      closeHowPopups();
      howPopup.setAttribute("aria-hidden", "false");
      howPopup.classList.add("open");
      link.setAttribute("aria-expanded", "true");
    } else {
      window.location.assign("index.html");
    }
  });
});

function createSacramentsPopup() {
  const panel = document.createElement("div");
  panel.className = "sacraments-popup";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "sacraments-popup-title");
  panel.setAttribute("aria-hidden", "true");
  panel.innerHTML = `
    <div class="sacraments-popup-inner">
      <p class="eyebrow">Sacraments</p>
      <h2 id="sacraments-popup-title">Sacraments of the Church</h2>
      <p>Select a sacrament to view preparation information.</p>
      <div class="sacraments-popup-links">
        <a href="infant-baptism.html"><strong>Infant Baptism</strong><span>Preparation for baptism →</span></a>
        <a href="eucharist.html"><strong>Eucharist</strong><span>First Holy Communion →</span></a>
        <a href="reconciliation.html"><strong>Reconciliation</strong><span>Confession and preparation →</span></a>
        <a href="confirmation.html"><strong>Confirmation</strong><span>Confirmation preparation →</span></a>
        <a href="holy-orders.html"><strong>Holy Orders</strong><span>Vocational discernment →</span></a>
        <a href="matrimony.html"><strong>Matrimony</strong><span>Marriage preparation →</span></a>
        <a href="anointing.html"><strong>Anointing of the Sick</strong><span>Pastoral care and anointing →</span></a>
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

const sacramentsPopup = createSacramentsPopup();

document.querySelectorAll('a[href="services.html#sacraments"]').forEach((link) => {
  if (link.textContent.trim() !== "Sacraments") return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (sacramentsPopup.getAttribute("aria-hidden") === "true") {
      sacramentsPopup.setAttribute("aria-hidden", "false");
      sacramentsPopup.classList.add("open");
      link.setAttribute("aria-expanded", "true");
    } else {
      window.location.assign("index.html");
    }
  });
});

function createFormationPopup() {
  const panel = document.createElement("div");
  panel.className = "formation-popup";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "formation-popup-title");
  panel.setAttribute("aria-hidden", "true");
  panel.innerHTML = `
    <div class="formation-popup-inner">
      <p class="eyebrow">Formation</p>
      <h2 id="formation-popup-title">Faith Formation</h2>
      <p>Explore religious education and formation for children, youth, and adults.</p>
      <div class="formation-popup-columns">
        <section>
          <h3>Religious Education for Children</h3>
          <a href="religious-education.html"><strong>About Religious Education</strong><span>Children’s catechism and faith formation →</span></a>
          <a href="religious-education-volunteer.html"><strong>Volunteer</strong><span>Serve as a catechist or helper →</span></a>
        </section>
        <section>
          <h3>Youth Formation</h3>
          <a href="middle-school-youth.html"><strong>Middle School Youth Ministry</strong><span>Faith, fellowship, and service →</span></a>
          <a href="high-school-youth.html"><strong>High School Youth Ministry</strong><span>Discipleship for teens →</span></a>
        </section>
        <section>
          <h3>Adult Formation</h3>
          <a href="adult-formation.html"><strong>Adult Formation</strong><span>Scripture, theology, and lifelong learning →</span></a>
        </section>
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

const formationPopup = createFormationPopup();

document.querySelectorAll('a[href="catechism.html"]').forEach((link) => {
  if (link.textContent.trim() !== "Formation") return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (formationPopup.getAttribute("aria-hidden") === "true") {
      formationPopup.setAttribute("aria-hidden", "false");
      formationPopup.classList.add("open");
      link.setAttribute("aria-expanded", "true");
    } else {
      window.location.assign("index.html");
    }
  });
});

function createParishLifePopup() {
  const panel = document.createElement("div");
  panel.className = "parish-life-popup";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "parish-life-popup-title");
  panel.setAttribute("aria-hidden", "true");
  panel.innerHTML = `
    <div class="parish-life-popup-inner">
      <p class="eyebrow">Parish Life</p>
      <h2 id="parish-life-popup-title">Ministries and Parish Life</h2>
      <p>Find a ministry that fits your gifts and helps our parish pray, serve, and grow together.</p>
      <div class="parish-life-popup-links">
        <a href="liturgical-ministries.html"><strong>Liturgical Ministries</strong><span>Altar servers, ushers, lectors, and more →</span></a>
        <a href="music-ministries.html"><strong>Music Ministries</strong><span>Choirs and instrumental ensembles →</span></a>
        <a href="prayer-ministries.html"><strong>Prayer Ministries</strong><span>Adoration, Legion of Mary, and prayer groups →</span></a>
        <a href="service-ministries.html"><strong>Service Ministries</strong><span>St. Vincent de Paul and parish outreach →</span></a>
        <a href="safe-environment.html"><strong>Safe Environment</strong><span>Protection, training, and diocesan resources →</span></a>
        <a href="contact.html"><strong>Interested in Joining?</strong><span>Open the ministry registration form →</span></a>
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

const parishLifePopup = createParishLifePopup();

document.querySelectorAll('a[href="ministries.html"]').forEach((link) => {
  if (link.textContent.trim() !== "Parish Life") return;
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (parishLifePopup.getAttribute("aria-hidden") === "true") {
      parishLifePopup.setAttribute("aria-hidden", "false");
      parishLifePopup.classList.add("open");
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
