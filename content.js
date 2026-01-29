// ==================================
// LeetCode++ Content Script v0.2
// ==================================

console.log("🚀 LeetCode++ active");

// ==================================
// Helper: get problem slug
// ==================================
function getProblemSlug() {
  const parts = window.location.pathname.split("/");
  return parts[2] || null;
}

// ==================================
// Temporary rating data
// ==================================
const ratingMap = {
  "two-sum": 800,
  "palindrome-number": 900,
  "reverse-integer": 850,
  "valid-palindrome": 850
};

// ==================================
// Inject rating next to title (FINAL)
// ==================================
let lastInjectedSlug = null;

function injectRating() {
  const slug = getProblemSlug();
  if (!slug || slug === lastInjectedSlug) return;

  // THIS matches your UI
  const titleEl = document.querySelector(
    'div[class*="text-title"]'
  );
  if (!titleEl) return;

  // remove old rating if exists
  const old = document.getElementById("lc-plus-rating");
  if (old) old.remove();

  const rating = ratingMap[slug];

  const span = document.createElement("span");
  span.id = "lc-plus-rating";
  span.innerText = rating ? ` ⭐ ${rating}` : " ⭐ N/A";

  span.style.marginLeft = "12px";
  span.style.fontSize = "14px";
  span.style.fontWeight = "500";
  span.style.color = "#6b7280";
  span.style.verticalAlign = "middle";

  titleEl.appendChild(span);

  lastInjectedSlug = slug;
  console.log("⭐ Rating injected for:", slug);
}

// Observe DOM (LeetCode is SPA)
const ratingObserver = new MutationObserver(injectRating);
ratingObserver.observe(document.body, {
  childList: true,
  subtree: true
});

// Initial try
injectRating();

// ==================================
// Submission observer (celebration)
// ==================================
let lastStatus = "";
let celebrating = false;

const submissionObserver = new MutationObserver(() => {
  const result = document.querySelector(
    'span[data-e2e-locator="submission-result"]'
  );
  if (!result) return;

  const status = result.innerText.trim();
  if (!status || status === lastStatus) return;

  if (status === "Accepted") {
    celebrate();
  }

  lastStatus = status;
});

submissionObserver.observe(document.body, {
  childList: true,
  subtree: true
});

// ==================================
// Celebration logic
// ==================================
function celebrate() {
  if (celebrating) return;
  celebrating = true;

  const audio = new Audio(
    chrome.runtime.getURL("assets/success.mp3")
  );
  audio.volume = 0.4;
  audio.play().catch(() => {});

  showSuccessAnimation();

  setTimeout(() => {
    celebrating = false;
  }, 2500);
}

// ==================================
// Success GIF (centered)
// ==================================
function showSuccessAnimation() {
  const gif = document.createElement("img");
  gif.src = chrome.runtime.getURL("assets/success.gif");

  gif.style.position = "fixed";
  gif.style.top = "50%";
  gif.style.left = "50%";
  gif.style.transform = "translate(-50%, -50%)";
  gif.style.width = "180px";
  gif.style.zIndex = "999999";
  gif.style.pointerEvents = "none";

  document.body.appendChild(gif);

  setTimeout(() => {
    gif.remove();
  }, 2000);
}
