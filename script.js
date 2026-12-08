/* =========================================================
   SWEETS VALLEY — script.js
   ---------------------------------------------------------
   EDIT YOUR CONTENT HERE.
   Everything the owner is likely to change (phone, hours,
   menu, prices, gallery, map link, social links) lives in
   the SITE object below. No other file needs to change.
   ========================================================= */

const SITE = {
  name: "Sweets Valley",
  tagline: "Fresh Moments. Sweet Memories.",
  owner: "Abdurahiman TM",

  // Contact (verified project input)
  phone: "+918590626110",            // used for tel: and sms: links
  phoneDisplay: "+91 85906 26110",   // how the number is shown

  // WhatsApp: keep false until the business confirms this number is its WhatsApp.
  // When true, WhatsApp buttons appear and the enquiry form can send via WhatsApp.
  whatsappVerified: false,
  whatsappNumber: "918590626110",    // country code + number, no "+" or spaces

  location: {
    line: "Kattangal, Kozhikode, Kerala, India",
    // Paste the shop's real Google Maps share link here once confirmed,
    // e.g. "https://maps.app.goo.gl/xxxx". Leave "" to hide the Directions button.
    mapsUrl: ""
  },

  // Opening hours: leave empty to show "to be confirmed".
  // Example: [{ days: "Monday – Saturday", time: "8:00 am – 10:00 pm" }, { days: "Sunday", time: "9:00 am – 9:00 pm" }]
  hours: [],

  // Social links: add only real, confirmed profiles. Example: { label: "Instagram", url: "https://instagram.com/..." }
  social: [],

  // Shows the slim "proposed website" notice at the top of the page.
  showDraftNotice: true,

  categories: [
    { id: "bakery",  name: "Bakery Favourites" },
    { id: "cakes",   name: "Cakes & Desserts" },
    { id: "savoury", name: "Savoury Snacks" },
    { id: "quick",   name: "Quick Bites" },
    { id: "drinks",  name: "Refreshing Beverages" }
  ],

  // Menu items.
  // price: number in rupees (e.g. 25) or null → shows "Price on request".
  // confirmed: set to true once Sweets Valley confirms the item → removes the "Sample item" label.
  menu: [
    { cat: "bakery",  name: "Cream Buns",      desc: "Soft, golden buns filled with light whipped cream and finished with a dusting of sugar.", img: "assets/images/cream-buns.jpg",      alt: "A soft bun filled with swirled whipped cream, dusted with sugar", price: null, confirmed: false },
    { cat: "bakery",  name: "Butter Pastries", desc: "Flaky, layered pastries with fruit and custard centres — perfect with an evening tea.",   img: "assets/images/butter-pastries.jpg", alt: "Flaky square pastries with cherry and apricot centres",          price: null, confirmed: false },
    { cat: "cakes",   name: "Chocolate Cake",  desc: "Rich chocolate layers with a glossy ganache drip, for birthdays or just because.",         img: "assets/images/chocolate-cake.jpg",  alt: "Chocolate mousse cake with a ganache drip and sugar pearls",    price: null, confirmed: false },
    { cat: "cakes",   name: "Cupcakes",        desc: "Vanilla cupcakes crowned with a swirl of buttercream and bright sprinkles.",              img: "assets/images/cupcakes.jpg",        alt: "Three vanilla cupcakes topped with white frosting and sprinkles", price: null, confirmed: false },
    { cat: "savoury", name: "Chicken Puffs",   desc: "Crisp, buttery puff pastry wrapped around a spiced chicken filling.",                      img: "assets/images/chicken-puffs.jpg",   alt: "Golden square puff pastries piled on a dark plate",              price: null, confirmed: false },
    { cat: "savoury", name: "Egg Puffs",       desc: "A tea-time classic: flaky pastry folded over egg and a gently spiced masala.",             img: "assets/images/egg-puffs.jpg",       alt: "A golden folded pastry on a white plate",                       price: null, confirmed: false },
    { cat: "quick",   name: "Sandwiches",      desc: "Toasted sandwiches with fresh fillings, cut and ready for a quick bite.",                  img: "assets/images/sandwiches.jpg",      alt: "Grilled triangle sandwiches with small bowls of dips",           price: null, confirmed: false },
    { cat: "quick",   name: "Chicken Rolls",   desc: "Golden rolls packed with seasoned chicken — easy to grab on the go.",                      img: "assets/images/chicken-rolls.jpg",   alt: "A pile of golden baked savoury rolls with a meat filling",       price: null, confirmed: false },
    { cat: "drinks",  name: "Fresh Lime",      desc: "Cool, zesty lime with mint — sweet, salted or soda, the way you like it.",                 img: "assets/images/fresh-lime.jpg",      alt: "A tall glass of lime juice with ice, lemon slices and mint",     price: null, confirmed: false },
    { cat: "drinks",  name: "Milkshakes",      desc: "Thick, creamy shakes topped with cream and chocolate drizzle.",                            img: "assets/images/milkshake.jpg",       alt: "A chocolate milkshake topped with cream, a cookie and drizzle",  price: null, confirmed: false }
  ],

  // Gallery. size: "" | "w2" (wide) | "h2" (tall) | "w2 h2" (large).
  // These are illustrative Unsplash photos. Replace with real Sweets Valley photos when available.
  gallery: [
    { img: "assets/images/g-cafe-interior.jpg",     size: "w2 h2", cap: "A warm, relaxed café atmosphere",           alt: "Bright café interior with wooden tables, chairs and string lights" },
    { img: "assets/images/g-chocolate-cupcake.jpg", size: "h2",    cap: "Chocolate hazelnut cupcake",                alt: "Chocolate cupcake topped with hazelnut cream and a truffle" },
    { img: "assets/images/g-fruit-tarts.jpg",       size: "",      cap: "Fruit-topped cream tarts",                  alt: "Small tarts topped with pink cream, berries, kiwi and edible flowers" },
    { img: "assets/images/g-strawberry-shake.jpg",  size: "",      cap: "Strawberry milkshake",                      alt: "Pink strawberry milkshake in a tall glass with fresh strawberries" },
    { img: "assets/images/g-meringue-pastry.jpg",   size: "h2",    cap: "Layered pastry with cream and meringue",    alt: "Cross-section of a flaky pastry with custard and toasted meringue" },
    { img: "assets/images/g-sesame-bun.jpg",        size: "w2",    cap: "Golden sesame-topped bake",                 alt: "A glossy golden bun sprinkled with sesame seeds" },
    { img: "assets/images/g-cream-brioche.jpg",     size: "",      cap: "Cream bun with a glass of milk",            alt: "A cream-filled bun beside a glass of frothy milk" },
    { img: "assets/images/butter-pastries.jpg",     size: "w2",    cap: "Fresh fruit pastries",                      alt: "Flaky pastries with cherry and apricot centres on a white tray" },
    { img: "assets/images/chicken-puffs.jpg",       size: "",      cap: "Flaky savoury puffs",                       alt: "Golden square puff pastries on a dark plate" }
  ]
};

/* =========================================================
   Below this line: page behaviour. No content to edit.
   ========================================================= */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };

  /* ---- Contact details from SITE ---- */
  const fields = { phoneDisplay: SITE.phoneDisplay, owner: SITE.owner, locationLine: SITE.location.line };
  $$("[data-field]").forEach((el) => { const v = fields[el.dataset.field]; if (v) el.textContent = v; });
  $$("[data-tel]").forEach((a) => { a.href = "tel:" + SITE.phone; });
  const waBase = "https://wa.me/" + SITE.whatsappNumber;
  if (SITE.whatsappVerified) {
    $$("[data-wa]").forEach((a) => { a.href = waBase + "?text=" + encodeURIComponent("Hello Sweets Valley, "); a.hidden = false; });
    const waLine = $("#waLine");
    waLine.innerHTML = '<a href="' + esc(waBase) + '" target="_blank" rel="noopener">Chat on WhatsApp</a>';
    $("#formHow").textContent = "This form does not send anything on its own. It prepares your message so you can send it on WhatsApp or by SMS, or copy it.";
  }
  if (SITE.location.mapsUrl) {
    const m = $("#mapsBtn"); m.href = SITE.location.mapsUrl; m.hidden = false;
    $("#mapsNote").hidden = true;
  }
  if (SITE.hours.length) {
    $("#hoursList").innerHTML = SITE.hours.map((h) => '<div class="hours-row"><span>' + esc(h.days) + "</span><span>" + esc(h.time) + "</span></div>").join("");
  }
  if (SITE.social.length) {
    const links = SITE.social.map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>").join(" ");
    $("#socials").innerHTML = links;
    $("#footSocial").innerHTML = links;
  }
  $("#year").textContent = String(new Date().getFullYear());

  /* ---- Draft notice ---- */
  const bar = $("#draftBar");
  if (!SITE.showDraftNotice || store.get("sv-draft-hidden")) bar.hidden = true;
  $(".draft-close").addEventListener("click", () => { bar.hidden = true; store.set("sv-draft-hidden", "1"); });

  /* ---- Image fallback: never show a broken image ---- */
  const markMissing = (img) => {
    const box = img.parentElement;
    if (!box || box.classList.contains("img-missing")) return;
    box.classList.add("img-missing");
    box.setAttribute("data-label", img.alt || SITE.name);
    img.style.visibility = "hidden";
  };
  document.addEventListener("error", (e) => { if (e.target.tagName === "IMG") markMissing(e.target); }, true);
  const checkImages = () => $$("img").forEach((img) => { if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) markMissing(img); });

  /* ---- Header: solid after the hero, active link ---- */
  const header = $(".site-header");
  const hero = $(".hero");
  const setSolid = () => header.classList.toggle("solid", window.scrollY > hero.offsetHeight - 120);
  setSolid();
  window.addEventListener("scroll", setSolid, { passive: true });
  window.addEventListener("resize", setSolid);

  const navLinks = $$('.nav ul a');
  const sectionIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.setAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id ? "true" : "false"));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["home", "story", "menu", "gallery", "visit", "contact"].forEach((id) => { const s = document.getElementById(id); if (s) sectionIO.observe(s); });

  /* ---- Mobile navigation ---- */
  const toggle = $(".menu-toggle");
  const nav = $("#siteNav");
  const setNav = (open) => {
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".sr").textContent = open ? "Close menu" : "Open menu";
    if (open) { const first = nav.querySelector("a"); if (first) first.focus(); }
  };
  toggle.addEventListener("click", () => setNav(!document.body.classList.contains("nav-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("nav-open")) { setNav(false); toggle.focus(); }
  });
  window.matchMedia("(min-width: 981px)").addEventListener("change", (m) => { if (m.matches) setNav(false); });

  /* ---- Menu ---- */
  const tabsEl = $("#menuTabs");
  const gridEl = $("#menuGrid");
  const catName = (id) => (SITE.categories.find((c) => c.id === id) || {}).name || "";
  const tabs = [{ id: "all", name: "All" }].concat(SITE.categories);
  let current = "all";

  tabsEl.innerHTML = tabs.map((t) => {
    const n = t.id === "all" ? SITE.menu.length : SITE.menu.filter((m) => m.cat === t.id).length;
    return '<button class="tab" type="button" role="tab" id="tab-' + esc(t.id) + '" data-cat="' + esc(t.id) + '" aria-controls="menuGrid">' +
      esc(t.name) + '<span class="tab-count">' + n + "</span></button>";
  }).join("");

  const priceText = (p) => (typeof p === "number" ? "₹" + p.toLocaleString("en-IN") : "Price on request");

  const renderMenu = (cat) => {
    current = cat;
    $$(".tab", tabsEl).forEach((b) => {
      const on = b.dataset.cat === cat;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
    });
    gridEl.setAttribute("aria-labelledby", "tab-" + cat);
    const items = SITE.menu.filter((m) => cat === "all" || m.cat === cat);
    gridEl.innerHTML = items.map((m, i) =>
      '<article class="dish" style="animation-delay:' + (i * 60) + 'ms">' +
        '<div class="dish-img"><img src="' + esc(m.img) + '" alt="' + esc(m.alt) + '" width="800" height="600" loading="lazy"></div>' +
        '<p class="dish-cat">' + esc(catName(m.cat)) + "</p>" +
        "<h3>" + esc(m.name) + "</h3>" +
        "<p>" + esc(m.desc) + "</p>" +
        '<div class="dish-foot"><span class="price">' + esc(priceText(m.price)) + "</span>" +
          (m.confirmed ? "" : '<span class="sample">Sample item · photo illustrative</span>') +
        "</div>" +
      "</article>"
    ).join("");
    $$("img", gridEl).forEach((img) => img.addEventListener("error", () => markMissing(img)));
  };

  tabsEl.addEventListener("click", (e) => { const b = e.target.closest(".tab"); if (b) renderMenu(b.dataset.cat); });
  tabsEl.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    const list = $$(".tab", tabsEl);
    let i = list.findIndex((b) => b.dataset.cat === current);
    if (e.key === "ArrowRight") i = (i + 1) % list.length;
    if (e.key === "ArrowLeft") i = (i - 1 + list.length) % list.length;
    if (e.key === "Home") i = 0;
    if (e.key === "End") i = list.length - 1;
    e.preventDefault();
    renderMenu(list[i].dataset.cat);
    list[i].focus();
    list[i].scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  renderMenu("all");

  // "Something delicious for every craving" shortcuts
  $("#cravings").addEventListener("click", (e) => {
    const b = e.target.closest("[data-goto]");
    if (!b) return;
    renderMenu(b.dataset.goto);
    document.getElementById("menu").scrollIntoView({ behavior: "smooth", block: "start" });
    const t = document.getElementById("tab-" + b.dataset.goto);
    if (t) setTimeout(() => t.focus({ preventScroll: true }), 600);
  });

  /* ---- Gallery + lightbox ---- */
  const galEl = $("#galGrid");
  galEl.innerHTML = SITE.gallery.map((g, i) =>
    '<li class="' + esc(g.size || "") + '"><button type="button" data-i="' + i + '" aria-label="View photo: ' + esc(g.cap) + '">' +
      '<img src="' + esc(g.img) + '" alt="' + esc(g.alt) + '" loading="lazy">' +
      '<span class="gal-cap" aria-hidden="true">' + esc(g.cap) + "</span>" +
    "</button></li>"
  ).join("");

  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  let li = 0;
  let lastFocus = null;
  const showLb = (i) => {
    li = (i + SITE.gallery.length) % SITE.gallery.length;
    const g = SITE.gallery[li];
    lbImg.src = g.img;
    lbImg.alt = g.alt;
    $("#lbCap").textContent = g.cap + " · illustrative photo";
    $("#lbCount").textContent = (li + 1) + " / " + SITE.gallery.length;
  };
  const openLb = (i) => {
    lastFocus = document.activeElement;
    showLb(i);
    if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  };
  const closeLb = () => { if (lb.open) lb.close(); };
  lb.addEventListener("close", () => { document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); });
  galEl.addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) openLb(Number(b.dataset.i)); });
  $(".lb-close").addEventListener("click", closeLb);
  $(".lb-prev").addEventListener("click", () => showLb(li - 1));
  $(".lb-next").addEventListener("click", () => showLb(li + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") showLb(li + 1);
    if (e.key === "ArrowLeft") showLb(li - 1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showLb(li + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---- Enquiry form (no backend: prepares a message, never claims it was sent) ---- */
  const form = $("#enquiryForm");
  const result = $("#formResult");
  const preview = $("#formPreview");
  const sendWa = $("#sendWa");
  const sendSms = $("#sendSms");
  const copyStatus = $("#copyStatus");
  let composed = "";

  const rules = [
    { id: "fName", test: (v) => v.trim().length >= 2, msg: "Please enter your name." },
    { id: "fPhone", test: (v) => v.replace(/\D/g, "").length >= 10, msg: "Please enter a phone number with at least 10 digits." },
    { id: "fMsg", test: (v) => v.trim().length >= 5, msg: "Please write a short message." }
  ];
  const validate = () => {
    let firstBad = null;
    rules.forEach((r) => {
      const el = document.getElementById(r.id);
      const ok = r.test(el.value);
      el.setAttribute("aria-invalid", String(!ok));
      const err = document.getElementById(r.id + "Err");
      err.textContent = ok ? "" : r.msg;
      if (ok) el.removeAttribute("aria-describedby"); else el.setAttribute("aria-describedby", r.id + "Err");
      if (!ok && !firstBad) firstBad = el;
    });
    return firstBad;
  };
  rules.forEach((r) => document.getElementById(r.id).addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") validate();
  }));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = validate();
    if (bad) { bad.focus(); result.hidden = true; return; }
    const d = new FormData(form);
    composed =
      "Hello " + SITE.name + ",\n\n" +
      "Name: " + d.get("name").trim() + "\n" +
      "Phone: " + d.get("phone").trim() + "\n" +
      "About: " + d.get("type") + "\n\n" +
      d.get("message").trim();
    preview.textContent = composed;
    sendSms.href = "sms:" + SITE.phone + "?&body=" + encodeURIComponent(composed);
    if (SITE.whatsappVerified) { sendWa.href = waBase + "?text=" + encodeURIComponent(composed); sendWa.hidden = false; }
    copyStatus.textContent = "";
    result.hidden = false;
    result.focus();
  });

  $("#copyMsg").addEventListener("click", async () => {
    if (!composed) return;
    try {
      await navigator.clipboard.writeText(composed);
      copyStatus.textContent = "Copied. Paste it into WhatsApp, SMS or any message app and send it to " + SITE.phoneDisplay + ".";
    } catch (err) {
      const range = document.createRange();
      range.selectNodeContents(preview);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      copyStatus.textContent = "Your browser blocked automatic copying. The message is selected — press Ctrl+C (or long-press → Copy).";
    }
  });

  /* ---- Final checks ---- */
  window.addEventListener("load", checkImages);
}
