/* ============================================================
   JanNeta 2.1 core script
   language toggle, login/onboarding, personalization,
   text-to-speech, scroll reveal, count-up, anime.js entrance
   ============================================================ */

/* ---------- Data: states and districts covered by this demo ---------- */
var JN_REGIONS = {
  up: {
    name: "उत्तर प्रदेश · Uttar Pradesh",
    districts: [
      { id: "meerut", name: "मेरठ", note: "डेमो में पूरी तरह शामिल", ok: true },
      { id: "lucknow", name: "लखनऊ", note: "जल्द आ रहा है", ok: false },
      { id: "gorakhpur", name: "गोरखपुर", note: "जल्द आ रहा है", ok: false },
      { id: "prayagraj", name: "प्रयागराज", note: "जल्द आ रहा है", ok: false }
    ]
  },
  pb: {
    name: "पंजाब · Punjab",
    districts: [
      { id: "kapurthala", name: "कपूरथला (फ़गवाड़ा)", note: "डेमो में पूरी तरह शामिल", ok: true },
      { id: "jalandhar", name: "जलंधर", note: "डेमो में पूरी तरह शामिल", ok: true },
      { id: "ludhiana", name: "लुधियाना", note: "जल्द आ रहा है", ok: false },
      { id: "amritsar", name: "अमृतसर", note: "जल्द आ रहा है", ok: false }
    ]
  }
};

function jnGetUser() {
  try { return JSON.parse(localStorage.getItem("jn_user")) || null; } catch (e) { return null; }
}
function jnSaveUser(u) {
  try { localStorage.setItem("jn_user", JSON.stringify(u)); } catch (e) {}
}

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- theme toggle (dark default) ---------- */
  var savedTheme = "dark";
  try { savedTheme = localStorage.getItem("jn_theme") || "dark"; } catch (e) {}
  document.body.setAttribute("data-theme", savedTheme);
  (function makeThemeBtn() {
    var lb = document.getElementById("langToggle");
    if (!lb || document.getElementById("themeToggle")) return;
    var tb = document.createElement("button");
    tb.className = "themebtn"; tb.id = "themeToggle";
    tb.textContent = savedTheme === "dark" ? "☀️" : "🌙";
    tb.title = "Theme";
    lb.parentNode.insertBefore(tb, lb);
    tb.addEventListener("click", function () {
      var cur = document.body.getAttribute("data-theme");
      var nxt = cur === "dark" ? "light" : "dark";
      document.body.setAttribute("data-theme", nxt);
      tb.textContent = nxt === "dark" ? "☀️" : "🌙";
      try { localStorage.setItem("jn_theme", nxt); } catch (e) {}
    });
  })();

  /* ---------- Language toggle ---------- */
  var btn = document.getElementById("langToggle");
  function setLang(lang) {
    document.body.setAttribute("data-lang", lang);
    if (btn) btn.textContent = (lang === "hi") ? "English" : "हिंदी";
    try { localStorage.setItem("janneta-lang", lang); } catch (e) {}
  }
  var saved = "hi";
  try { saved = localStorage.getItem("janneta-lang") || "hi"; } catch (e) {}
  setLang(saved);
  if (btn) btn.addEventListener("click", function () {
    setLang(document.body.getAttribute("data-lang") === "hi" ? "en" : "hi");
  });

  /* ---------- Login / onboarding ---------- */
  var onb = document.getElementById("onboarding");
  var user = jnGetUser();

  function renderUserChip() {
    var slot = document.getElementById("userSlot");
    if (!slot) return;
    var u = jnGetUser();
    if (u && u.name) {
      slot.innerHTML = '<span class="userchip" id="userChip" title="बदलने के लिए क्लिक करें">👤 ' +
        u.name.split(" ")[0] + (u.districtName ? " · " + u.districtName : "") + "</span>";
      document.getElementById("userChip").addEventListener("click", openOnboarding);
    } else {
      slot.innerHTML = '<span class="userchip" id="userChip">👤 लॉग इन करें</span>';
      document.getElementById("userChip").addEventListener("click", openOnboarding);
    }
  }

  var obState = null, obDistrict = null;

  function openOnboarding() {
    if (!onb) return;
    obState = null; obDistrict = null;
    onb.classList.add("open");
    obShowStep(1);
    var u = jnGetUser();
    if (u && u.name) document.getElementById("obName").value = u.name;
  }
  function closeOnboarding() { if (onb) onb.classList.remove("open"); }

  function obShowStep(n) {
    [1, 2, 3].forEach(function (i) {
      var s = document.getElementById("obStep" + i);
      if (s) s.style.display = (i === n) ? "block" : "none";
    });
    var dots = document.querySelectorAll(".onb-steps i");
    dots.forEach(function (d, i) { d.classList.toggle("on", i < n); });
  }

  var obNext1 = document.getElementById("obNext1");
  if (obNext1) obNext1.addEventListener("click", function () {
    var nm = document.getElementById("obName").value.trim();
    if (!nm) { document.getElementById("obName").focus(); return; }
    var u = jnGetUser() || {};
    u.name = nm; jnSaveUser(u);
    obBuildStates(); obShowStep(2);
  });

  function obBuildStates() {
    var box = document.getElementById("obStates");
    if (!box) return;
    box.innerHTML = "";
    Object.keys(JN_REGIONS).forEach(function (k) {
      var b = document.createElement("button");
      b.className = "onb-opt"; b.type = "button";
      b.innerHTML = JN_REGIONS[k].name;
      b.addEventListener("click", function () {
        obState = k; obDistrict = null;
        box.querySelectorAll(".onb-opt").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        obBuildDistricts();
        document.getElementById("obNext2").disabled = false;
      });
      box.appendChild(b);
    });
  }

  function obBuildDistricts() {
    var box = document.getElementById("obDistricts");
    if (!box || !obState) return;
    box.innerHTML = "";
    JN_REGIONS[obState].districts.forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "onb-opt" + (d.ok ? "" : " lock");
      b.innerHTML = d.name + "<small>" + d.note + "</small>";
      if (d.ok) {
        b.addEventListener("click", function () {
          obDistrict = d;
          box.querySelectorAll(".onb-opt").forEach(function (x) { x.classList.remove("sel"); });
          b.classList.add("sel");
          document.getElementById("obDone").disabled = false;
        });
      }
      box.appendChild(b);
    });
  }

  var obNext2 = document.getElementById("obNext2");
  if (obNext2) obNext2.addEventListener("click", function () {
    if (obState) { obBuildDistricts(); obShowStep(3); }
  });

  var obDone = document.getElementById("obDone");
  if (obDone) obDone.addEventListener("click", function () {
    var u = jnGetUser() || {};
    u.state = obState;
    u.district = obDistrict ? obDistrict.id : null;
    u.districtName = obDistrict ? obDistrict.name : null;
    jnSaveUser(u);
    closeOnboarding();
    personalize();
    renderUserChip();
  });

  var obSkip = document.getElementById("obSkip");
  if (obSkip) obSkip.addEventListener("click", function () {
    jnSaveUser(jnGetUser() || { skipped: true });
    closeOnboarding(); renderUserChip();
  });
  var obBack2 = document.getElementById("obBack2");
  if (obBack2) obBack2.addEventListener("click", function () { obShowStep(2); });

  function personalize() {
    var u = jnGetUser();
    var g = document.getElementById("greetName");
    if (g && u && u.name) g.textContent = u.name.split(" ")[0];
    var heroGreet = document.getElementById("heroGreet");
    if (heroGreet && u && u.name) heroGreet.style.display = "block";
    if (u && u.district) {
      var tile = document.querySelector('[data-area="' + u.district + '"], [data-alt="' + u.district + '"]');
      if (tile && !tile.querySelector(".yourarea")) {
        var tag = document.createElement("span");
        tag.className = "yourarea"; tag.textContent = "आपका क्षेत्र";
        tile.appendChild(tag);
      }
    }
  }

  renderUserChip();
  personalize();
  if (!user && !jnGetUser()) { setTimeout(openOnboarding, 700); }

  /* ---------- Listen buttons (browser TTS, free) ---------- */
  document.querySelectorAll(".listen").forEach(function (el) {
    el.addEventListener("click", function () {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(el.getAttribute("data-text") || "");
      u.lang = "hi-IN"; u.rate = 0.95;
      window.speechSynthesis.speak(u);
    });
  });

  /* ---------- Scroll reveal ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Count-up stats ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1200, t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { countUp(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    document.querySelectorAll("[data-count]").forEach(function (el) { cio.observe(el); });
  }

  /* ---------- anime.js entrance flourishes ---------- */
  if (window.anime) {
    anime({ targets: ".hero h1", translateY: [26, 0], opacity: [0, 1], duration: 800, easing: "easeOutCubic" });
    anime({ targets: ".hero p.tag", translateY: [20, 0], opacity: [0, 1], duration: 800, delay: 180, easing: "easeOutCubic" });
    anime({ targets: ".hero .stat", translateY: [24, 0], opacity: [0, 1], duration: 700, delay: anime.stagger(120, { start: 350 }), easing: "easeOutCubic" });
    var fab = document.getElementById("chatFab");
    if (fab) anime({ targets: fab, scale: [0, 1], duration: 650, delay: 900, easing: "easeOutBack" });
  }

  /* ---------- Year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
