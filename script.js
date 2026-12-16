"use strict";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const soloPhotos = [
  { src: "assets/photos/sujith/849506293_1098542522806078_8261157818366168201_n.png", caption: "Sujith, at twenty." },
  { src: "assets/photos/sujith/851188283_1110869008424344_1998573874024053472_n.png", caption: "A portrait to remember." },
  { src: "assets/photos/sujith/656870777_18128879596492217_3065475369081482820_n.webp", caption: "Sujith, at twenty." },
  { src: "assets/photos/sujith/625154606_18064607927252561_1290267810457994622_n.jpg", caption: "A portrait to remember." },
  { src: "assets/photos/sujith/534717093_18093831280648077_8166739374663507343_n.webp", caption: "A favorite portrait." },
  { src: "assets/photos/sujith/WhatsApp Image 2026-10-19 at 4.14.01 PM.jpeg", caption: "A recent favorite." },
  { src: "assets/photos/sujith/WhatsApp Image 2026-10-19 at 4.14.24 PM.jpeg", caption: "Another portrait to remember." },
  { src: "assets/photos/sujith/WhatsApp Image 2026-10-19 at 4.15.22 PM.jpeg", caption: "One more favorite portrait." }
];
const familyPhotos = [
  { src: "assets/photos/family/fam.png", caption: "The people who feel like home." },
  { src: "assets/photos/family/WhatsApp Image 2026-12-09 at 6.06.56 PM.jpeg", caption: "A happy family moment." },
  { src: "assets/photos/family/WhatsApp Image .jpeg", caption: "Family, always close." },
  { src: "assets/photos/family/1.jpeg", caption: "Together in a family portrait." },
  { src: "assets/photos/family/2.jpeg", caption: "A memory with family." },
  { src: "assets/photos/family/3.jpeg", caption: "A family moment to keep." },
  { src: "assets/photos/family/4.jpeg", caption: "Smiles, laughter, and family." },
  { src: "assets/photos/family/5.jpeg", caption: "A favorite family photo." },
  { src: "assets/photos/family/7.jpeg", caption: "Another memory together." },
  { src: "assets/photos/family/8.jpeg", caption: "The little ones, all smiles." },
  { src: "assets/photos/family/846346437_1115286844299283_5233009807160403848_n.png", caption: "A family portrait." },
  { src: "assets/photos/family/849769912_2386977968709842_8649093700926126513_n.png", caption: "Together, always." },
  { src: "assets/photos/family/851352185_1463845499180930_8261755809623673625_n.png", caption: "A day with family." },
  { src: "assets/photos/family/851425421_3499191153595084_5420606809232378545_n.png", caption: "One to keep close." }
];
const couplePhotos = [
  { src: "assets/photos/caroline/m1 (2).jpeg", caption: "A favorite photo." },
  { src: "assets/photos/caroline/m1 (3).jpeg", caption: "A favorite photo." },
  { src: "assets/photos/caroline/m1 (4).jpeg", caption: "A little piece of the story." },
  { src: "assets/photos/caroline/8.jpeg", caption: "A playful car-ride memory." },
  { src: "assets/photos/caroline/10.jpeg", caption: "A smile worth keeping." },
  { src: "assets/photos/caroline/11.jpeg", caption: "A day together to remember." },
  { src: "assets/photos/caroline/14.jpeg", caption: "A favorite selfie together." },
  { src: "assets/photos/caroline/68.jpeg", caption: "A little car-ride moment." },
  { src: "assets/photos/caroline/98.jpeg", caption: "One more favorite moment." },
  { src: "assets/photos/caroline/WhatsApp Image 2026-08-28 at 10.01.08 PM.jpeg", caption: "A moment to keep." },
  { src: "assets/photos/caroline/WhatsApp Image 2026-08-28 at 10.01.09 PM.jpeg", caption: "A moment to keep." },
  { src: "assets/photos/caroline/WhatsApp Image 2026-08-28 at 10.15.29 PM.jpeg", caption: "A moment to remember." },
  { src: "assets/photos/caroline/WhatsApp Image 2026-08-28 at 10.16.33 PM.jpeg", caption: "A moment to remember." }
];

// Replace the remaining placeholder names and wishes before sharing.
const wishes = Array.from({ length: 6 }, (_, index) => ({
  name: index === 0
    ? "Priyooooo"
    : index === 2
      ? "Sinthiya"
      : index === 3
        ? "Yuvasri"
        : index === 4
          ? "Laxmiiii"
          : index === 5
            ? "Dhuya Dharshini"
            : `Friend ${index + 1}`,
  message: index === 2
    ? "Happy Birthday Sujithhh! 🥳🎂❤️ You're genuinely such a good person and one of the nicest people I've known. Thank you for always helping me and being there whenever I need it. Never change the way you are, because your kindness makes you special. Wishing you lots of happiness, success, and everything you've ever wished for. Keep smiling and stay the same good-hearted person always! Have the best birthday! 🫶🏻✨❤️"
    : index === 3
      ? "🎂❤️ Happiest Birthday Sujitheyyyy! 🥹🫶🏻💗\n\nNee eppovume happy ah irukkanum, un life la nee aasai padura ellame nadakkanum! ✨ Career la periya success achieve pannanum, un dreams ellame fulfil aaganum 🧿❤️ Caro kooda un love success aagi, unga rendu peroda future um beautiful ah irukkanum 🥹❤️‍🩹 Unga love la eppovume trust, care, understanding irukkanum. Rendu perum life la nalla settle aagi happy ah irukkanum 💗 Nee oru romba nalla paiyan, unakku life la ellame best ah nadakummm sujitheyyyy 🫂❤️\n\nChennai la irundhappo enkala romba nalla paathukitta, un care um support um enakku romba special 🥹💗 Adha eppovume marakka maaten. Thank you for everything 🫶🏻 Happiest Birthday once again, Sujitheyyyy 🎂🥳💗🧿"
      : index === 4
        ? "Wishing you the best birthday ever 💗....may this birthday brings you close to ur loved one for rest of ur life... Have a cheerful and joyful moments as i wish u to have ever... Watever the thing u face just be cool as always... Be calm and love ur betterhalf more than before..... Happy birthday sujitheyyyy"
        : index === 5
          ? "Happy b'day sujith ❤️😊 Life happy iru unnaku pidichatha panuu. Wish you many more happy returns of day birthday Nala enjoy panuu. Ennalameyy nalatheyy nadakum ❤️. Thanks sujith nee ennaku neriya panirukaa 🥹❤️ oru brother place la thanksss ✨. Sry unnagala naa neriya hurt paniten 🫠. Neeum Caroline eppavume happy ah irukanum atha en aasai ☺️. Once again wish you many more happy returns of day ❤️ enjoy the day 🙌🏻✨\n\n— Dhuya Dharshini"
          : "Add this friend's complete birthday wish here. No personal wish was supplied yet.",
  photos: index === 2
    ? [
      "assets/photos/Friends/1.jpeg",
      "assets/photos/Friends/2.jpeg",
      "assets/photos/Friends/3.jpeg"
    ]
    : [],
  voice: index === 0
    ? { label: "Priyooooo", source: "assets/photos/voice/Priyooooo.ogg" }
    : null
}));

// Secret code for the personal letter.
const LETTER_CODE = "Sujith";
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
let activeToast = null;
let toastTimeout = 0;
let sparkleBound = false;

function makePhotoFrame(src, alt = "Birthday photo", label = `Add photo · ${src}`) {
  const frame = document.createElement("div");
  frame.className = "photo-window crt-frame";
  const image = document.createElement("img");
  image.src = src;
  image.alt = alt;
  image.loading = "lazy";
  const fallback = document.createElement("div");
  fallback.className = "photo-placeholder";
  fallback.setAttribute("aria-hidden", "true");
  const initial = document.createElement("span");
  initial.className = "placeholder-initial";
  initial.textContent = "PHOTO";
  const note = document.createElement("span");
  note.textContent = label;
  fallback.append(initial, note);
  frame.append(image, fallback);
  image.addEventListener("error", () => frame.classList.add("is-missing"), { once: true });
  if (image.complete && image.naturalWidth === 0) frame.classList.add("is-missing");
  return frame;
}

const photoGroups = { solo: soloPhotos, family: familyPhotos, couple: couplePhotos };
let lightboxGroup = [];
let lightboxIndex = 0;

function createGalleryItem(photo, index, group, className) {
  const item = document.createElement("figure");
  item.className = className;
  item.tabIndex = 0;
  item.setAttribute("role", "button");
  item.setAttribute("aria-label", `Open photo ${index + 1}: ${photo.caption || photo.src}`);
  const frame = makePhotoFrame(photo.src, photo.caption || "Birthday photo", `ADD PHOTO · ${photo.src}`);
  item.append(frame);
  const caption = document.createElement("figcaption");
  caption.textContent = photo.caption || `PHOTO ${String(index + 1).padStart(2, "0")}`;
  item.append(caption);
  const activate = () => {
    item.classList.add("is-flashing");
    window.setTimeout(() => item.classList.remove("is-flashing"), 520);
    window.setTimeout(() => showLightbox(photoGroups[group], index), reducedMotion ? 0 : 125);
  };
  item.addEventListener("click", activate);
  item.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); activate(); }
  });
  return item;
}

function renderGallery(targetId, photos, group, className) {
  const target = $(`#${targetId}`);
  const emptyNote = targetId === "solo-gallery" ? $("#solo-empty-note") : null;
  if (emptyNote) emptyNote.hidden = photos.length > 0;
  if (target) photos.forEach((photo, index) => target.append(createGalleryItem(photo, index, group, className)));
}
renderGallery("solo-gallery", soloPhotos, "solo", "solo-frame");
renderGallery("family-photos", familyPhotos.slice(1), "family", "photo-frame");
renderGallery("couple-photos", couplePhotos, "couple", "photo-frame");
renderGallery("finale-memory-photos", soloPhotos, "solo", "photo-frame");

$$("[data-photo]").forEach(composition => {
  const source = composition.dataset.photo;
  composition.classList.add("crt-frame");
  const existingImage = $("img", composition);
  const image = existingImage || document.createElement("img");
  image.src = source;
  image.alt = composition.dataset.alt || "Birthday photo";
  image.loading = "lazy";
  if (!existingImage) composition.prepend(image);
  const check = () => composition.classList.toggle("photo-missing", !image.naturalWidth);
  image.addEventListener("error", check, { once: true });
  if (image.complete) check();
  if (source === "assets/photos/sujith/WhatsApp Image 2026-10-19 at 4.15.22 PM.jpeg") {
    const showCoverPlaceholder = () => {
      if (!image.naturalWidth) {
        $(".cover-placeholder-note")?.removeAttribute("hidden");
        $(".home-hero")?.classList.add("cover-missing");
      }
    };
    image.addEventListener("error", showCoverPlaceholder, { once: true });
    if (image.complete) showCoverPlaceholder();
  }
  composition.addEventListener("click", event => {
    if (event.target.closest("button,a")) return;
    sparkleAt(event.clientX, event.clientY);
  });
});

function photoLightbox(dialog, photos, index) {
  const imageArea = $(".lightbox-photo", dialog);
  const photo = photos[index];
  imageArea.replaceChildren(makePhotoFrame(photo.src, photo.caption || "Birthday photo", `ADD PHOTO · ${photo.src}`));
  $("figcaption", dialog).textContent = photo.caption || "";
  $(".lightbox-count", dialog).textContent = `${String(index + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
}

function showLightbox(photos, index) {
  const dialog = $("#lightbox");
  if (!dialog) return;
  lightboxGroup = photos;
  lightboxIndex = index;
  photoLightbox(dialog, lightboxGroup, lightboxIndex);
  if (!dialog.open) dialog.showModal();
}

function changeLightbox(amount) {
  if (!lightboxGroup.length) return;
  lightboxIndex = (lightboxIndex + amount + lightboxGroup.length) % lightboxGroup.length;
  photoLightbox($("#lightbox"), lightboxGroup, lightboxIndex);
}

const lightboxDialog = $("#lightbox");
if (lightboxDialog) {
  $$(".lightbox-arrow", lightboxDialog).forEach(button => button.addEventListener("click", () => changeLightbox(button.classList.contains("next") ? 1 : -1)));
  lightboxDialog.addEventListener("click", event => { if (event.target === lightboxDialog) lightboxDialog.close(); });
  lightboxDialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") changeLightbox(-1);
    if (event.key === "ArrowRight") changeLightbox(1);
  });
}

function showToast(message) {
  const region = $(".toast-region");
  if (!region) return;
  if (activeToast) activeToast.remove();
  window.clearTimeout(toastTimeout);
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  const icon = document.createElement("span");
  icon.textContent = "✧";
  const text = document.createElement("span");
  text.textContent = message;
  const close = document.createElement("button");
  close.type = "button";
  close.setAttribute("aria-label", "Dismiss notification");
  close.textContent = "×";
  close.addEventListener("click", () => toast.remove());
  toast.append(icon, text, close);
  region.append(toast);
  activeToast = toast;
  toastTimeout = window.setTimeout(() => {
    toast.classList.add("toast-out");
    window.setTimeout(() => { toast.remove(); if (activeToast === toast) activeToast = null; }, 280);
  }, 3300);
}

async function shareText(text, title) {
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title, text });
      showToast("Thanks for sharing your message with Sujith. ♡");
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
      console.error("Unable to open the device share menu.", error);
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast("Message copied. Paste it into a message to Sujith. ♡");
  } catch (error) {
    console.error("Unable to copy birthday message.", error);
    showToast("Sharing is unavailable here. You can select and copy the message text.");
  }
}

function setupReview() {
  const form = $("#site-review-form");
  if (!form) return;
  const feeling = $("#review-feeling");
  const message = $("#review-message");
  const status = $("#review-status");
  const shareButton = $(".review-share");
  const storageKey = "sujith-birthday-site-review";
  const readReview = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      return saved && typeof saved.feeling === "string" && typeof saved.message === "string"
        ? saved : null;
    } catch (error) {
      console.error("Unable to load the birthday website review.", error);
      status.textContent = "Could not load a saved review from this browser.";
      return null;
    }
  };
  const saved = readReview();
  if (saved) {
    feeling.value = saved.feeling;
    message.value = saved.message;
    status.textContent = "Your last review is saved in this browser.";
    shareButton.hidden = false;
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    const review = { feeling: feeling.value, message: message.value.trim() };
    if (!review.feeling || !review.message) {
      status.textContent = "Choose how you feel and write a short review first.";
      return;
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(review));
      status.textContent = "Your review is saved in this browser. You can share it below.";
      shareButton.hidden = false;
      showToast("Thanks for sharing how the birthday website felt, Sujith. ♡");
    } catch (error) {
      console.error("Unable to save the birthday website review.", error);
      status.textContent = "Could not save your review in this browser.";
    }
  });
  shareButton.addEventListener("click", () => {
    const review = readReview();
    if (review) shareText(`Sujith’s website review\nFeeling: ${review.feeling}\n${review.message}`, "Sujith’s birthday website review");
  });
}
setupReview();

function sparkleAt(x, y) {
  if (reducedMotion) return;
  ["✧", "✦", "♡", "✧", "·", "✦"].forEach((symbol, index) => {
    const spark = document.createElement("span");
    spark.className = "click-sparkle";
    spark.textContent = symbol;
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;
    spark.style.setProperty("--spark-x", `${Math.cos(index * Math.PI / 3) * (24 + Math.random() * 28)}px`);
    spark.style.setProperty("--spark-y", `${Math.sin(index * Math.PI / 3) * (24 + Math.random() * 28)}px`);
    document.body.append(spark);
    window.setTimeout(() => spark.remove(), 850);
  });
}

function burstConfetti(count = 60) {
  if (reducedMotion) return;
  const colors = ["#72c5f2", "#b7e8ff", "#f7fcff", "#a9d4e9", "#e8cf94", "#8bbfd7"];
  for (let index = 0; index < Math.min(count, 90); index += 1) {
    const bit = document.createElement("span");
    bit.className = "confetti-bit";
    bit.style.left = `${Math.random() * 100}vw`;
    bit.style.background = colors[index % colors.length];
    bit.style.setProperty("--drift", `${Math.random() * 150 - 75}px`);
    bit.style.setProperty("--spin", `${Math.random() * 720 - 360}deg`);
    bit.style.animationDelay = `${Math.random() * .7}s`;
    document.body.append(bit);
    window.setTimeout(() => bit.remove(), 3400);
  }
}

function openMessage(title, message) {
  const dialog = $("#message-dialog");
  if (!dialog) { showToast(message); return; }
  const giftHomeSurprise = $("#gift-home-surprise", dialog);
  if (giftHomeSurprise) giftHomeSurprise.hidden = true;
  $("h2", dialog).textContent = title;
  $(".dialog-copy", dialog).textContent = message;
  dialog.showModal();
}

$$("[data-close]").forEach(button => button.addEventListener("click", () => button.closest("dialog").close()));
$$("dialog").forEach(dialog => dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
}));
$$("[data-action='open-message']").forEach(button => button.addEventListener("click", event => {
  openMessage(button.dataset.title, button.dataset.message);
  sparkleAt(event.clientX, event.clientY);
  showToast(`A little note, made with love. ✨`);
}));
$$("[data-action='toast']").forEach(button => button.addEventListener("click", () => showToast(button.dataset.message || "A little surprise, just for you. ✨")));
$$("[data-action='sparkle-toast']").forEach(button => button.addEventListener("click", event => {
  sparkleAt(event.clientX, event.clientY);
  burstConfetti(16);
  showToast("A little sparkle, just for you. ✨");
}));

function setupQuickActions() {
  const trigger = $(".floating-sparkle");
  if (!trigger) return;
  const menu = document.createElement("nav");
  menu.className = "quick-actions";
  menu.id = "quick-actions-menu";
  menu.setAttribute("aria-label", "Quick birthday navigation");
  menu.hidden = true;
  [
    ["index.html", "Home"],
    ["story.html", "The story"],
    ["people.html", "Family"],
    ["girlfriend.html", "Caroline"],
    ["friends.html", "Friends & wishes"],
    ["game.html", "Photo puzzle"],
    ["my-photos.html", "My photos"],
    ["letter.html", "The letter"],
    ["celebration.html", "Birthday finale"],
    ["celebration.html#birthday-review", "Leave a final review"]
  ].forEach(([href, label]) => {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    const currentPage = location.pathname.split("/").pop() || "index.html";
    if (new URL(link.href, location.href).pathname.endsWith(currentPage) && !href.includes("#")) {
      link.setAttribute("aria-current", "page");
      link.classList.add("current");
    }
    menu.append(link);
  });
  const confetti = document.createElement("button");
  confetti.type = "button";
  confetti.textContent = "Send a little confetti";
  confetti.addEventListener("click", () => {
    burstConfetti(50);
    showToast("A little celebration, just for you. ✨");
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
  });
  menu.append(confetti);
  const effects = document.createElement("button");
  effects.type = "button";
  effects.setAttribute("aria-pressed", "false");
  effects.textContent = "Pause visual effects";
  effects.addEventListener("click", () => {
    const paused = document.body.classList.toggle("effects-paused");
    effects.setAttribute("aria-pressed", String(paused));
    effects.textContent = paused ? "Resume visual effects" : "Pause visual effects";
    showToast(paused ? "Visual effects paused. Tap again to resume." : "Visual effects are back. ✨");
  });
  menu.append(effects);
  const compliment = document.createElement("button");
  compliment.type = "button";
  compliment.textContent = "A little birthday reminder";
  compliment.addEventListener("click", () => {
    const reminders = [
      "You deserve to feel celebrated today. ♡",
      "Your next chapter has so much room for good things.",
      "Take a moment today to be proud of how far you’ve come.",
      "You matter to the people who are lucky enough to know you."
    ];
    openMessage("A little reminder for you", reminders[Math.floor(Math.random() * reminders.length)]);
  });
  menu.append(compliment);
  document.body.append(menu);
  trigger.setAttribute("aria-label", "Open quick birthday actions");
  trigger.setAttribute("aria-controls", menu.id);
  trigger.setAttribute("aria-expanded", "false");
  trigger.addEventListener("click", () => {
    menu.hidden = !menu.hidden;
    trigger.setAttribute("aria-expanded", String(!menu.hidden));
    if (!menu.hidden) menu.querySelector("a")?.focus();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !menu.hidden) {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      trigger.focus();
    }
  });
}
setupQuickActions();

const birthdayPages = [
  ["index.html", "Home"],
  ["people.html", "Family"],
  ["girlfriend.html", "Caroline"],
  ["friends.html", "Friends"],
  ["game.html", "Photo puzzle"],
  ["my-photos.html", "My photos"],
  ["letter.html", "Letter"],
  ["celebration.html", "Finale"]
];
const visitedPagesStorageKey = "birthday-visited-pages";
let pageSequenceComplete = false;

function setupVisitedPages() {
  const currentPath = location.pathname.split("/").pop() || "index.html";
  const currentIndex = birthdayPages.findIndex(([path]) => path === currentPath);
  if (currentIndex < 0) return;

  let visitedPages;
  try {
    const savedPages = JSON.parse(sessionStorage.getItem(visitedPagesStorageKey) || "[]");
    visitedPages = Array.isArray(savedPages)
      ? savedPages.filter(path => birthdayPages.some(([pagePath]) => pagePath === path))
      : [];
    if (!visitedPages.includes(currentPath)) visitedPages.push(currentPath);
    sessionStorage.setItem(visitedPagesStorageKey, JSON.stringify(visitedPages));
  } catch (error) {
    console.error("Unable to save the birthday pages visited.", error);
    showToast("Your visited birthday pages could not be saved in this browser.");
    return;
  }

  pageSequenceComplete = birthdayPages.every(([path]) => visitedPages.includes(path));
  const banner = document.createElement("div");
  banner.className = "page-sequence-banner";
  banner.setAttribute("role", "status");
  banner.setAttribute("aria-live", "polite");
  const message = document.createElement("span");
  const progressList = document.createElement("span");
  progressList.className = "page-sequence-list";
  progressList.setAttribute("aria-label", "Birthday page visit status");
  if (pageSequenceComplete) {
    message.textContent = `ALL ${birthdayPages.length} PAGES COMPLETE · THANK YOU FOR EXPLORING`;
  } else {
    message.textContent = `${visitedPages.length} OF ${birthdayPages.length} PAGES VISITED · EXPLORE EVERY PAGE`;
  }
  birthdayPages.forEach(([path, name]) => {
    const pageLink = document.createElement("a");
    pageLink.href = path;
    pageLink.textContent = `${visitedPages.includes(path) ? "✓" : "○"} ${name}`;
    pageLink.setAttribute("aria-label", `${name}: ${visitedPages.includes(path) ? "visited" : "not visited yet"}`);
    if (path === currentPath) {
      pageLink.setAttribute("aria-current", "page");
    }
    progressList.append(pageLink);
  });
  if (!pageSequenceComplete) {
    const nextMissingPage = birthdayPages.find(([path]) => !visitedPages.includes(path));
    if (nextMissingPage) {
      progressList.querySelector(`a[href="${nextMissingPage[0]}"]`)?.classList.add("page-sequence-unvisited");
    }
  }
  banner.append(message, progressList);
  $(".site-header")?.insertAdjacentElement("afterend", banner);
}
setupVisitedPages();

function setupWelcome() {
  const dialog = $("#welcome-dialog");
  const open = $("[data-action='open-welcome']");
  const shouldAutoOpen = new URLSearchParams(window.location.search).get("open-surprise") === "1";
  if (!dialog || (!open && !shouldAutoOpen)) return;
  const instruction = $("#pattern-instruction");
  const progress = $("#pattern-progress");
  const canvas = $("#pattern-canvas");
  const context = canvas.getContext("2d");
  const clearButton = $("#pattern-clear");
  const patternStatus = $("#pattern-status");
  const wordsPanel = $("#pattern-words");
  const wordList = $("#pattern-word-list");
  const nextButton = $("#pattern-next");
  const unlockForm = $("#pattern-unlock-form");
  const answerInput = $("#pattern-answer");
  const unlockStatus = $("#pattern-unlock-status");
  const videoStatus = $("#pattern-video-status");
  const video = $("#welcome-surprise-video");

  const patterns = [
    { shape: "heart", hint: "Hint: This shape is often used to show love.", word: "HAPPY" },
    { shape: "star", hint: "Hint: You can see this twinkling in the night sky.", word: "BIRTHDAY" },
    { shape: "circle", hint: "Hint: This round shape has no corners.", word: "TO" },
    { shape: "triangle", hint: "Hint: This shape has three sides and three corners.", word: "YOU" }
  ];
  const sampleCount = 64;
  let patternIndex = 0;
  let drawingPoints = [];
  let isDrawing = false;
  let patternComplete = false;

  function drawStroke() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    if (!drawingPoints.length) return;
    context.beginPath();
    context.moveTo(drawingPoints[0].x, drawingPoints[0].y);
    drawingPoints.slice(1).forEach(point => context.lineTo(point.x, point.y));
    context.strokeStyle = patternComplete ? "#54aa80" : "#4d96b7";
    context.lineWidth = 12;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.stroke();
  }

  function clearDrawing() {
    drawingPoints = [];
    drawStroke();
  }

  function setPattern() {
    const pattern = patterns[patternIndex];
    instruction.textContent = pattern.hint;
    progress.textContent = `HINT ${patternIndex + 1} OF ${patterns.length}`;
    patternStatus.textContent = "Draw the shape in one stroke. A little rough is okay.";
  }

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height
    };
  }

  function resamplePath(points) {
    const path = points.slice();
    path.push(path[0]);
    const lengths = [0];
    for (let index = 1; index < path.length; index += 1) {
      lengths.push(lengths[index - 1] + Math.hypot(
        path[index].x - path[index - 1].x,
        path[index].y - path[index - 1].y
      ));
    }
    const totalLength = lengths[lengths.length - 1];
    if (!totalLength) return null;
    const sampled = [];
    let segment = 1;
    for (let index = 0; index < sampleCount; index += 1) {
      const target = totalLength * index / sampleCount;
      while (segment < lengths.length - 1 && lengths[segment] < target) segment += 1;
      const segmentLength = lengths[segment] - lengths[segment - 1];
      const amount = segmentLength ? (target - lengths[segment - 1]) / segmentLength : 0;
      sampled.push({
        x: path[segment - 1].x + (path[segment].x - path[segment - 1].x) * amount,
        y: path[segment - 1].y + (path[segment].y - path[segment - 1].y) * amount
      });
    }
    return sampled;
  }

  function normalizePath(points) {
    const bounds = points.reduce((result, point) => ({
      minX: Math.min(result.minX, point.x),
      maxX: Math.max(result.maxX, point.x),
      minY: Math.min(result.minY, point.y),
      maxY: Math.max(result.maxY, point.y)
    }), { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });
    const width = bounds.maxX - bounds.minX;
    const height = bounds.maxY - bounds.minY;
    if (!width || !height) return null;
    return resamplePath(points.map(point => ({
      x: (point.x - bounds.minX) / width,
      y: (point.y - bounds.minY) / height
    })));
  }

  function createTemplate(shape) {
    if (shape === "circle") {
      return Array.from({ length: 96 }, (_, index) => {
        const angle = Math.PI * 2 * index / 96;
        return { x: 0.5 + Math.cos(angle) * 0.5, y: 0.5 + Math.sin(angle) * 0.5 };
      });
    }
    if (shape === "heart") {
      return Array.from({ length: 128 }, (_, index) => {
        const angle = Math.PI * 2 * index / 128;
        const sin = Math.sin(angle);
        const y = 13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle);
        return { x: 16 * sin ** 3, y: -y };
      });
    }
    if (shape === "star") {
      return Array.from({ length: 10 }, (_, index) => {
        const angle = -Math.PI / 2 + index * Math.PI / 5;
        const radius = index % 2 === 0 ? 1 : 0.42;
        return { x: 0.5 + Math.cos(angle) * radius * 0.5, y: 0.5 + Math.sin(angle) * radius * 0.5 };
      });
    }
    return [
      { x: 0.5, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: 1 }
    ];
  }

  function shapeDistance(drawn, template) {
    let bestDistance = Infinity;
    for (const direction of [1, -1]) {
      for (let offset = 0; offset < sampleCount; offset += 1) {
        let total = 0;
        for (let index = 0; index < sampleCount; index += 1) {
          const templateIndex = (offset + direction * index + sampleCount * 2) % sampleCount;
          const dx = drawn[index].x - template[templateIndex].x;
          const dy = drawn[index].y - template[templateIndex].y;
          total += dx * dx + dy * dy;
        }
        bestDistance = Math.min(bestDistance, Math.sqrt(total / sampleCount));
      }
    }
    return bestDistance;
  }

  function matchesHint(points, shape) {
    if (points.length < 20) return false;
    const bounds = points.reduce((result, point) => ({
      minX: Math.min(result.minX, point.x),
      maxX: Math.max(result.maxX, point.x),
      minY: Math.min(result.minY, point.y),
      maxY: Math.max(result.maxY, point.y)
    }), { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });
    const width = bounds.maxX - bounds.minX;
    const height = bounds.maxY - bounds.minY;
    const gap = Math.hypot(
      points[points.length - 1].x - points[0].x,
      points[points.length - 1].y - points[0].y
    );
    if (Math.min(width, height) < 70 || gap > Math.hypot(width, height) * 0.38) return false;
    const normalized = normalizePath(points);
    if (!normalized) return false;
    const distances = patterns.map(pattern => ({
      shape: pattern.shape,
      distance: shapeDistance(normalized, normalizePath(createTemplate(pattern.shape)))
    })).sort((first, second) => first.distance - second.distance);
    const expectedDistance = distances.find(result => result.shape === shape).distance;
    const closestOtherDistance = distances.find(result => result.shape !== shape).distance;
    return expectedDistance <= 0.24 && expectedDistance + 0.035 < closestOtherDistance;
  }

  function resetChallenge() {
    patternIndex = 0;
    patternComplete = false;
    isDrawing = false;
    clearDrawing();
    canvas.hidden = false;
    clearButton.hidden = false;
    instruction.hidden = false;
    progress.hidden = false;
    patternStatus.hidden = false;
    wordsPanel.hidden = true;
    wordList.textContent = "";
    nextButton.hidden = true;
    unlockForm.hidden = true;
    unlockForm.reset();
    unlockStatus.textContent = "";
    videoStatus.hidden = true;
    videoStatus.textContent = "";
    video.pause();
    video.currentTime = 0;
    video.hidden = true;
    setPattern();
  }

  function finishPattern() {
    isDrawing = false;
    if (patternComplete) return;
    if (!matchesHint(drawingPoints, patterns[patternIndex].shape)) {
      patternStatus.textContent = "Not quite. Try drawing a little closer to the hint.";
      clearDrawing();
      return;
    }

    patternComplete = true;
    drawStroke();
    clearButton.hidden = true;
    wordsPanel.hidden = false;
    wordList.textContent = patterns.slice(0, patternIndex + 1).map(pattern => pattern.word).join(" · ");
    if (patternIndex < patterns.length - 1) {
      patternStatus.textContent = `You found: ${patterns[patternIndex].word}`;
      nextButton.hidden = false;
    } else {
      canvas.hidden = true;
      clearButton.hidden = true;
      instruction.hidden = true;
      progress.hidden = true;
      patternStatus.textContent = "All four words found! Join them together to unlock your video.";
      unlockForm.hidden = false;
      answerInput.focus();
    }
  }

  canvas.addEventListener("pointerdown", event => {
    if (patternComplete) return;
    event.preventDefault();
    clearDrawing();
    isDrawing = true;
    drawingPoints.push(canvasPoint(event));
    drawStroke();
    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointermove", event => {
    if (!isDrawing) return;
    drawingPoints.push(canvasPoint(event));
    drawStroke();
  });

  canvas.addEventListener("pointerup", event => {
    if (!isDrawing) return;
    drawingPoints.push(canvasPoint(event));
    finishPattern();
  });

  canvas.addEventListener("pointercancel", () => {
    if (!isDrawing) return;
    isDrawing = false;
    clearDrawing();
    patternStatus.textContent = "Drawing cancelled. Try again.";
  });

  clearButton.addEventListener("click", () => {
    if (patternComplete) return;
    clearDrawing();
    patternStatus.textContent = "Drawing cleared. Try the clue again.";
  });

  nextButton.addEventListener("click", () => {
    if (!patternComplete || patternIndex >= patterns.length - 1) return;
    patternIndex += 1;
    patternComplete = false;
    clearDrawing();
    clearButton.hidden = false;
    nextButton.hidden = true;
    setPattern();
  });

  unlockForm.addEventListener("submit", async event => {
    event.preventDefault();
    unlockStatus.textContent = "";
    const expectedAnswer = patterns.map(pattern => pattern.word).join("").toLowerCase();
    const submittedAnswer = answerInput.value.replace(/[^a-z]/gi, "").toLowerCase();
    if (submittedAnswer !== expectedAnswer) {
      unlockStatus.textContent = "Those words don't match yet. Check the four words and try again.";
      return;
    }
    canvas.hidden = true;
    clearButton.hidden = true;
    wordsPanel.hidden = true;
    unlockForm.hidden = true;
    video.hidden = false;
    try {
      await video.play();
    } catch (error) {
      console.error("Unable to autoplay the unlocked birthday video.", error);
      videoStatus.hidden = false;
      videoStatus.textContent = "The video is ready. Press play on the video controls to start.";
    }
  });

  dialog.addEventListener("close", resetChallenge);

  function showWelcome(event) {
    resetChallenge();
    dialog.showModal();
    sparkleAt(event?.clientX ?? window.innerWidth / 2, event?.clientY ?? window.innerHeight / 2);
    burstConfetti(42);
    showToast("A little surprise is waiting for you! ✨");
  }
  open?.addEventListener("click", showWelcome);
  if (shouldAutoOpen) {
    const cleanUrl = new URL(window.location.href);
    cleanUrl.searchParams.delete("open-surprise");
    window.history.replaceState(null, "", cleanUrl);
    window.setTimeout(() => showWelcome(), 0);
  }
}
setupWelcome();

function setupWishes() {
  const target = $("#friend-grid");
  if (!target) return;
  let activeIndex = 0;
  const dialog = $("#message-dialog");
  dialog?.addEventListener("close", () => {
    const player = $("#friend-wish-voice audio", dialog);
    if (player) {
      player.pause();
      player.currentTime = 0;
    }
  });
  wishes.forEach((wish, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "wish-note";
    button.innerHTML = `<span class="wish-symbol" aria-hidden="true">${["♡", "✧", "✉", "✦", "❀"][index % 5]}</span><span class="wish-name"></span><span class="wish-open">OPEN NOTE ↗</span>`;
    $(".wish-name", button).textContent = wish.name;
    button.setAttribute("aria-label", `Open ${wish.name}'s birthday wish`);
    button.addEventListener("click", event => {
      activeIndex = index;
      showWish();
      dialog.showModal();
      sparkleAt(event.clientX, event.clientY);
      showToast("Someone sent you a little love. 💌");
    });
    target.append(button);
  });
  function showWish() {
    const wish = wishes[activeIndex];
    $("h2", dialog).textContent = wish.name;
    $(".dialog-copy", dialog).textContent = wish.message;
    const photoGrid = $("#friend-wish-photos", dialog);
    if (photoGrid) {
      photoGrid.replaceChildren();
      photoGrid.hidden = !wish.photos.length;
      wish.photos.forEach((source, index) => {
        const image = document.createElement("img");
        image.src = source;
        image.alt = `${wish.name} photo ${index + 1}`;
        image.loading = "lazy";
        photoGrid.append(image);
      });
    }
    const voiceNote = $("#friend-wish-voice", dialog);
    if (voiceNote) {
      const player = $("audio", voiceNote);
      voiceNote.hidden = !wish.voice;
      player.pause();
      player.removeAttribute("src");
      player.load();
      if (wish.voice) {
        $("#friend-wish-voice-label", voiceNote).textContent = `${wish.voice.label} · VOICE NOTE`;
        player.src = wish.voice.source;
      }
    }
    const eyebrow = $(".eyebrow", dialog);
    if (eyebrow) eyebrow.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${wishes.length} · A NOTE FOR YOU`;
    const action = $("[data-wish-next]", dialog);
    if (action) action.textContent = activeIndex === wishes.length - 1 ? "CLOSE THE LAST NOTE ♡" : "READ THE NEXT WISH →";
  }
  const readAll = $("[data-action='read-all']");
  readAll?.addEventListener("click", () => {
    activeIndex = 0;
    showWish();
    dialog.showModal();
  });
  if (dialog && !$("[data-wish-next]", dialog)) {
    const next = document.createElement("button");
    next.type = "button";
    next.className = "text-button";
    next.dataset.wishNext = "";
    next.addEventListener("click", () => {
      if (activeIndex >= wishes.length - 1) { dialog.close(); return; }
      activeIndex += 1;
      showWish();
      sparkleAt(window.innerWidth / 2, window.innerHeight / 2);
    });
    $("[data-close]", dialog)?.after(next);
  }
}
setupWishes();

function setupLetter() {
  const form = $("#letter-lock");
  if (!form) return;
  const input = $("#letter-code");
  const error = $("#letter-error");
  const content = $("#birthday-letter");
  const readWhen = $("#read-when-section");
  const lockArea = $(".letter-lock-area");
  const openLetterButton = $("#open-letter-button");
  const englishCopy = $("#letter-english");
  const tanglishCopy = $("#letter-tanglish");
  const hintStages = $$(".letter-hint-stage", form);
  const nextHint = $("[data-next-hint]", form);
  let visibleHintStage = 0;
  let codeAccepted = false;
  nextHint?.addEventListener("click", () => {
    if (visibleHintStage >= hintStages.length - 1) return;
    hintStages[visibleHintStage].hidden = true;
    visibleHintStage += 1;
    hintStages[visibleHintStage].hidden = false;
    nextHint.hidden = visibleHintStage === hintStages.length - 1;
    if (!nextHint.hidden) nextHint.innerHTML = `SHOW STAGE ${visibleHintStage + 2} <span>↓</span>`;
    input.focus();
  });
  $$("[data-letter-language]").forEach(button => button.addEventListener("click", event => {
    const showTanglish = button.dataset.letterLanguage === "tanglish";
    englishCopy.hidden = showTanglish;
    tanglishCopy.hidden = !showTanglish;
    $$("[data-letter-language]").forEach(option => {
      option.setAttribute("aria-pressed", String(option === button));
    });
    sparkleAt(event.clientX, event.clientY);
    showToast(showTanglish ? "Tanglish version selected. ♡" : "English version selected. ♡");
  }));
  $$("[data-letter-number]").forEach(button => button.addEventListener("click", event => {
    const showNumber = button.dataset.letterNumber;
    $$("[data-letter-copy-number]").forEach(copy => {
      copy.hidden = copy.dataset.letterCopyNumber !== showNumber;
    });
    $$("[data-letter-number]").forEach(option => {
      option.setAttribute("aria-pressed", String(option === button));
    });
    const topline = $(".letter-topline");
    if (topline) {
      const right = $("span:last-child", topline);
      if (right) right.textContent = showNumber === "1" ? "LETTER 01 · BY CAROLINE" : "LETTER 02";
    }
    sparkleAt(event.clientX, event.clientY);
  }));
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (codeAccepted) return;
    if (input.value.trim().toLowerCase() !== LETTER_CODE.toLowerCase()) {
      error.textContent = "That code didn't open it. Try the clue again. ♡";
      input.select();
      return;
    }
    codeAccepted = true;
    input.readOnly = true;
    form.querySelector(".code-field button").hidden = true;
    openLetterButton.hidden = false;
    error.textContent = "Code accepted. Open your letter whenever you're ready. ♡";
    openLetterButton.focus();
  });
  openLetterButton.addEventListener("click", () => {
    content.classList.remove("hidden-letter");
    content.removeAttribute("inert");
    content.setAttribute("aria-hidden", "false");
    readWhen.hidden = false;
    lockArea.classList.add("unlocked");
    form.querySelector(".envelope-art").classList.add("envelope-open");
    sparkleAt(window.innerWidth / 2, window.innerHeight / 2);
    showToast("The letter is yours, Sujith. 💌");
    burstConfetti(32);
    window.setTimeout(() => content.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" }), reducedMotion ? 0 : 220);
  });
  $("[data-action='reopen-letter']")?.addEventListener("click", () => content.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" }));
  $("[data-action='copy-letter']")?.addEventListener("click", async buttonEvent => {
    const text = $(".letter-content").innerText;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Letter copied. Keep it close. ♡");
    } catch {
      showToast("Copy is unavailable here; you can select the letter text instead.");
    }
    buttonEvent.currentTarget.blur();
  });
}
setupLetter();

const whenMessages = [
  ["Read this when you feel sad.", "You don’t have to turn today around all at once. Give yourself a little room to feel what you feel, and remember that a hard moment is not the whole story. You are cared for, even when it’s difficult to feel it."],
  ["Read this when you feel stressed.", "Pause for a breath. You are allowed to take one thing at a time. You don’t need to solve the whole week in this minute. Be gentle with yourself; getting through today is enough."],
  ["Read this when you doubt yourself.", "You have made it through every day that brought you here. You can learn as you go, change course, and still be doing just fine. Your worth is not a scorecard."],
  ["Read this when you feel lonely.", "Even when people are far away or busy, you matter to the people who care about you. Reach out if you can. You deserve company, kindness, and to be heard."],
  ["Read this when you need a smile.", "Here is your official reminder to unclench your jaw, relax your shoulders, and let one small nice thing count. You deserve a little lightness."],
  ["Read this when you miss the people who care about you.", "Distance and busy days don’t erase care. Somewhere, someone is glad they know you and is wishing good things for you. Keep that close."],
  ["Read this when you need motivation.", "You don’t need a perfect plan to take one honest next step. Start small. Rest when you need to. You are allowed to build a life at your own pace."],
  ["Read this when you want to remember today.", "Today is a reminder that you are appreciated. Keep the good words and the memories, and remember that people wanted to celebrate you. Happy birthday, Sujith."]
];
function setupReadWhen() {
  const target = $("#when-grid");
  if (!target) return;
  whenMessages.forEach(([title, message], index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "when-envelope";
    button.innerHTML = `<span aria-hidden="true">${["♡", "✧", "✉", "☾"][index % 4]}</span><b></b><i>OPEN THIS NOTE ↗</i>`;
    $("b", button).textContent = title;
    button.addEventListener("click", event => {
      openMessage(title, message);
      sparkleAt(event.clientX, event.clientY);
      showToast("A little reminder, right when you needed it. ✧");
    });
    target.append(button);
  });
}
setupReadWhen();

function setupCelebration() {
  const wish = $("[data-action='make-wish']");
  const blow = $("[data-action='blow-candles']");
  const cake = $(".birthday-cake");
  const cakeScene = $(".cake-scene");
  const surprise = $("#candle-surprise");
  const voiceStatus = $(".birthday-voice-status");
  const birthdayVoice = $(".birthday-voice");
  const giftVideoDialog = $("#gift-video-dialog");
  const giftVideoStage = $("#gift-video-stage");
  const giftVideo = $("#gift-surprise-video");
  const giftVideoStatus = $("#gift-video-status");
  const giftHomeSurprise = $("#gift-home-surprise");
  let surpriseTimer = 0;
  let voiceActive = false;
  function finishBirthdayVoice() {
    voiceActive = false;
    if (birthdayVoice) {
      birthdayVoice.pause();
      birthdayVoice.currentTime = 0;
    }
    if (voiceStatus) voiceStatus.hidden = true;
    if (musicOptionsButton) musicOptionsButton.disabled = false;
  }
  function stopBirthdayVoice() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    finishBirthdayVoice();
  }
  async function openGiftVideo() {
    if (!giftVideoDialog || !giftVideo || !giftVideoStage) return;
    giftVideoDialog.showModal();
    giftVideo.src = giftVideo.dataset.src;
    giftVideo.load();

    const playback = giftVideo.play().catch(error => {
      if (giftVideo.error) {
        giftVideoStatus.textContent = "The birthday video could not load. Check that assets/surprise-video.mp4 was published.";
        return;
      }
      console.error("Unable to play the birthday gift video.", error);
      giftVideoStatus.textContent = "The video couldn't start. Press play on the video controls to try again.";
    });
    try {
      if (typeof giftVideo.webkitEnterFullscreen === "function") {
        giftVideo.webkitEnterFullscreen();
      } else if (document.fullscreenEnabled && !document.fullscreenElement) {
        await giftVideoStage.requestFullscreen();
      }
    } catch (error) {
      console.error("Unable to switch the birthday gift video to fullscreen.", error);
      giftVideoStatus.textContent = "Fullscreen is unavailable here. The video is open; use its controls to watch.";
    }
    await playback;
  }

  function closeGiftVideo() {
    giftVideo?.pause();
    if (giftVideo) giftVideo.currentTime = 0;
    if (giftVideoDialog?.open) giftVideoDialog.close();
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(error => {
        console.error("Unable to exit birthday video fullscreen.", error);
      });
    }
  }

  function showGiftCompletionNote() {
    openMessage(
      "One last surprise…",
      "Your little gift video is finished! There’s one more surprise waiting for you on the home page. Tap below to open it. ♡"
    );
    if (giftHomeSurprise) giftHomeSurprise.hidden = false;
  }

  giftVideo?.addEventListener("loadeddata", () => {
    giftVideoStatus.textContent = "Happy birthday, Sujith! Enjoy your surprise. ♡";
  });
  giftVideo?.addEventListener("error", () => {
    giftVideoStatus.textContent = "The birthday video could not load. Check that assets/surprise-video.mp4 was published.";
  });
  giftVideo?.addEventListener("ended", () => {
    closeGiftVideo();
    showGiftCompletionNote();
  });
  $("[data-close-gift-video]")?.addEventListener("click", closeGiftVideo);
  giftVideoDialog?.addEventListener("cancel", event => {
    event.preventDefault();
    closeGiftVideo();
  });
  giftVideoDialog?.addEventListener("click", event => {
    if (event.target === giftVideoDialog) closeGiftVideo();
  });
  function playSpeechFallback() {
    const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices() : [];
    const voice = voices.find(item => /^en(-|_)?in/i.test(item.lang)) || voices.find(item => /^en/i.test(item.lang));
    if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) {
      finishBirthdayVoice();
      showToast("The birthday voice message could not play. Please check your sound.");
      return;
    }
    const message = new window.SpeechSynthesisUtterance("Happy birthday, Sujith!");
    if (voice) {
      message.voice = voice;
      message.lang = voice.lang;
    } else {
      message.lang = "en-IN";
    }
    message.rate = 0.9;
    message.pitch = 1.08;
    message.onend = finishBirthdayVoice;
    message.onerror = () => {
      finishBirthdayVoice();
      showToast("The birthday voice message could not play.");
    };
    window.speechSynthesis.speak(message);
  }
  function playBirthdayVoice() {
    if (!birthdayVoice) {
      showToast("The birthday voice clip is missing. Check assets/happy-birthday-sujith.wav.");
      return;
    }
    voiceActive = true;
    if (voiceStatus) voiceStatus.hidden = false;
    if (musicOptionsButton) musicOptionsButton.disabled = true;
    birthdayVoice.currentTime = 0;
    birthdayVoice.play().catch(() => {
      if (!voiceActive) return;
      if (birthdayVoice) birthdayVoice.pause();
      playSpeechFallback();
    });
  }
  birthdayVoice?.addEventListener("ended", finishBirthdayVoice);
  wish?.addEventListener("click", event => {
    $(".wish-reveal").hidden = false;
    sparkleAt(event.clientX, event.clientY);
    showToast("A wish is already on its way. ✧");
  });
  blow?.addEventListener("click", () => {
    const extinguished = !cake.classList.contains("candles-out");
    cake.classList.toggle("candles-out", extinguished);
    cakeScene?.classList.toggle("candles-out", extinguished);
    blow.innerHTML = extinguished ? "RELIGHT THE CANDLES <span>✧</span>" : "BLOW OUT THE CANDLES <span>♡</span>";
    window.clearTimeout(surpriseTimer);
    if (extinguished) {
      playBirthdayVoice();
      $(".wish-reveal").hidden = false;
      $(".wish-reveal").textContent = "Make your wish… ✨";
      surpriseTimer = window.setTimeout(() => {
        surprise?.showModal();
        burstConfetti(28);
      }, reducedMotion ? 0 : 900);
    } else {
      stopBirthdayVoice();
      surprise?.close();
      $(".wish-reveal").hidden = true;
    }
  });
  $("[data-action='reveal-gift']")?.addEventListener("click", () => {
    surprise?.close();
    const gift = $("[data-action='open-gift']");
    gift?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    window.setTimeout(() => gift?.focus(), reducedMotion ? 0 : 400);
  });
  $("[data-action='open-gift']")?.addEventListener("click", event => {
    if (voiceActive) stopBirthdayVoice();
    const gift = event.currentTarget;
    gift.classList.add("gift-open");
    openGiftVideo();
    burstConfetti(36);
    sparkleAt(event.clientX, event.clientY);
    showToast("Your birthday video surprise is opening! 🎁");
  });
}
setupCelebration();

const musicOptionsButton = $(".music-options-toggle");

function openMusicPicker() {
  let picker = $("#music-picker-dialog");
  if (!picker) {
    picker = document.createElement("dialog");
    picker.id = "music-picker-dialog";
    picker.className = "music-picker-dialog";
    picker.setAttribute("aria-labelledby", "music-picker-title");
    picker.innerHTML = `
      <button class="modal-close" type="button" data-close aria-label="Close music choices">×</button>
      <span class="modal-ornament">♫ ♡ ✧</span>
      <p class="eyebrow">PICK THE SOUNDTRACK</p>
      <h2 id="music-picker-title">Choose a <em>song.</em></h2>
      <p class="music-picker-copy">Select a song to open it on YouTube.</p>
      <div class="music-song-options" role="group" aria-label="Birthday song choices">
        <button type="button" data-youtube-query="Thean Sudare Thean Sudare song">THEAN SUDARE <span>♥</span></button>
        <button type="button" data-youtube-query="Minnalvalavu song">MINNALVALAVU <span>♥</span></button>
        <button type="button" data-youtube-query="Urugi Urugi song">URUGI URUGI <span>♥</span></button>
        <button type="button" data-youtube-query="Ennai Vittu song">ENNAI VITTU <span>♥</span></button>
        <button type="button" data-youtube-query="Thamarai Poovukkum song">THAMARAI POOVUKKUM <span>♥</span></button>
        <button type="button" data-youtube-query="Happpiest birthday song Tamil">HAPPY BIRTHDAY <span>♪</span></button>
      </div>
      <form class="music-custom-search" id="music-custom-search">
        <label for="music-custom-song">OR SEARCH YOUR OWN SONG</label>
        <div>
          <input id="music-custom-song" name="song" type="search" autocomplete="off" placeholder="Type a song name">
          <button type="submit" aria-label="Search YouTube">↗</button>
        </div>
      </form>
    `;
    document.body.append(picker);

    picker.querySelectorAll("[data-close]").forEach(button => {
      button.addEventListener("click", () => picker.close());
    });
    picker.querySelectorAll("[data-youtube-query]").forEach(button => {
      button.addEventListener("click", () => {
        openYouTubeSong(button.dataset.youtubeQuery);
        picker.close();
      });
    });
    picker.querySelector("#music-custom-search").addEventListener("submit", event => {
      event.preventDefault();
      const input = picker.querySelector("#music-custom-song");
      const query = input.value.trim();
      if (!query) {
        input.focus();
        return;
      }
      openYouTubeSong(query);
      picker.close();
    });
  }

  if (typeof picker.showModal === "function") picker.showModal();
  else picker.setAttribute("open", "");
}

function openYouTubeSong(query) {
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  showToast("Opening your song on YouTube. ♪");
}

musicOptionsButton?.addEventListener("click", openMusicPicker);

/* Keyboard Escape is native for dialogs; explicit close buttons keep each modal easy to dismiss. */
$$(".main-nav a").forEach(link => {
  const destination = new URL(link.href, location.href);
  if (destination.pathname.endsWith(location.pathname.split("/").pop() || "index.html")) link.classList.add("current");
});

const progress = $(".reading-progress span");
const backTop = $(".back-top");
function updateScrollUi() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
  backTop?.classList.toggle("visible", window.scrollY > 460);
}
window.addEventListener("scroll", updateScrollUi, { passive: true });
updateScrollUi();
backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));

const revealObserver = "IntersectionObserver" in window && !reducedMotion
  ? new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("in-view"); revealObserver.unobserve(entry.target); }
    }), { threshold: .12 })
  : null;
$$(".reveal-on-scroll").forEach(element => {
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add("in-view");
});
