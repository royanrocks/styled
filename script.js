const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchors = document.querySelectorAll(".nav-links a");
const form = document.getElementById("styled-intake-form");
const errorEl = document.getElementById("form-error");
const successEl = document.getElementById("form-success");
const submitBtn = document.getElementById("form-submit");
const bookingSection = document.getElementById("book");

const webhookUrl = "https://hook.us1.make.com/vkjr8mjefywofj4lkmd25141u6tj2aha";
const calendlyUrl = "https://calendly.com/lawrenceorechnyc/30min";

let lastY = window.scrollY;
let ticking = false;

const onScroll = () => {
  const y = window.scrollY;
  const delta = y - lastY;

  if (Math.abs(delta) > 20) {
    if (delta > 0 && y > 100) {
      header?.classList.add("is-hidden");
    } else {
      header?.classList.remove("is-hidden");
    }

    lastY = y;
  }

  ticking = false;
};

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(onScroll);
    ticking = true;
  }
});

navToggle?.addEventListener("click", () => {
  const open = navLinks?.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", open ? "true" : "false");
});

for (const anchor of navAnchors) {
  anchor.addEventListener("click", () => {
    navLinks?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
}

const setStatus = (type, message) => {
  if (!errorEl || !successEl) return;

  errorEl.textContent = type === "error" ? message : "";
  successEl.textContent = type === "success" ? message : "";
};

const getValue = (data, key) => (data.get(key) || "").toString().trim();

const isWebhookConfigured = () =>
  webhookUrl.startsWith("https://hook.") && !webhookUrl.includes("replace-with");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  setStatus("", "");

  const data = new FormData(form);

  if (getValue(data, "company")) {
    return;
  }

  const payload = {
    Time: new Date().toISOString(),
    Source: "Styled intake site",
    "First Name": getValue(data, "firstName"),
    "Last Name": getValue(data, "lastName"),
    Email: getValue(data, "email"),
    Phone: getValue(data, "phone"),
    "Current Outfit Links": getValue(data, "currentOutfitLinks"),
    "Inspiration Links": getValue(data, "inspirationLinks"),
    "Height / Sizing / Shoe Size": getValue(data, "sizing"),
    Budget: getValue(data, "budget"),
    "Upcoming Occasions": getValue(data, "upcomingOccasions"),
    "Likes / References": getValue(data, "likes"),
    "Dislikes": getValue(data, "dislikes"),
    "Main Style Problem": getValue(data, "mainStyleProblem"),
    "Main Style Problem Other": getValue(data, "mainStyleProblemOther"),
    "Current Style Confidence": getValue(data, "confidence"),
    "Success Definition": getValue(data, "successDefinition"),
    "Calendly URL": calendlyUrl,
  };

  const requiredFields = [
    "First Name",
    "Last Name",
    "Email",
    "Current Outfit Links",
    "Inspiration Links",
    "Budget",
    "Likes / References",
    "Dislikes",
    "Main Style Problem",
    "Current Style Confidence",
    "Success Definition",
  ];

  const missingField = requiredFields.find((field) => !payload[field]);

  if (missingField) {
    setStatus("error", "Please complete all required fields.");
    return;
  }

  if (!isWebhookConfigured()) {
    setStatus("error", "The Styled Make webhook has not been configured yet.");
    return;
  }

  submitBtn?.setAttribute("disabled", "true");
  if (submitBtn) submitBtn.textContent = "Sending...";

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Webhook request failed: ${response.status}`);
    }

    form.reset();
    setStatus("success", "Thanks - your intake was sent. Book your consultation below.");

    if (bookingSection) {
      bookingSection.hidden = false;
      bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  } catch (error) {
    setStatus("error", "Unable to submit right now. Please try again.");
  } finally {
    submitBtn?.removeAttribute("disabled");
    if (submitBtn) submitBtn.textContent = "Send intake";
  }
});
