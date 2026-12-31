"use strict";

var state = { cat: "classes", query: "", slug: null, arch: "none", view: "" };

// ── Роутинг по hash: #/, #/classes, #/classes/wizard, #/classes/wizard/arch-slug ──
var CATS = {
  classes: 1,
  prestige: 1,
  npc: 1,
  traits: 1,
  skills: 1,
  races: 1,
  bestiary: 1,
  spells: 1,
  rules: 1,
};

function applyHash() {
  var parts = (location.hash || "")
    .replace(/^#\/?/, "")
    .split("/")
    .filter(Boolean);
  var cat = CATS[parts[0]] ? parts[0] : "home";
  var view = "";
  var slug = parts[1] || null;
  var arch = parts[2] || "none";

  // Бестиарий сообщества: #/bestiary/community[/<slug>[/edit]]
  if (cat === "bestiary" && parts[1] === "community") {
    view = "community";
    slug = parts[2] || null;
    arch = parts[3] || "none";
  } else if (cat === "bestiary" && parts[1] === "new") {
    // Старый адрес формы создания — ведём в раздел сообщества
    location.replace("#/bestiary/community/new");
    return;
  }

  // Некорректный hash — на главную
  if (cat === "home" && parts.length) {
    location.replace("#/");
    return;
  }

  state.cat = cat;
  state.slug = slug;
  state.arch = arch;
  state.view = view;
  syncUI();

  // Данные раздела догружаем после отрисовки: список покажет
  // «Загрузка…», затем перерисуется (данные пришли)
  if (cat !== "home") {
    ensureList(cat, function () {
      // slug мог стать валидным только теперь — перепроверяем редирект
      if (
        state.slug &&
        !(state.cat === "bestiary" && state.slug === "new") &&
        !window.PF1_ITEMS.some(function (x) {
          return x.slug === state.slug && x._cat === state.cat;
        })
      ) {
        location.replace(
          state.cat === "bestiary" && state.view === "community"
            ? "#/bestiary/community"
            : "#/" + state.cat,
        );
        return;
      }
      syncUI();
    });
  }
}

function updateHash() {
  var h = "#/" + (state.cat === "home" ? "" : state.cat);
  if (state.cat === "bestiary" && state.view === "community") {
    h += "/community";
    if (state.slug) h += "/" + state.slug;
    if (state.slug && state.arch !== "none") h += "/" + state.arch;
  } else {
    if (state.slug) h += "/" + state.slug;
    if (state.slug && state.arch !== "none") h += "/" + state.arch;
  }
  if (h !== location.hash) location.hash = h; // порождает hashchange → applyHash
}

// Приводим шапку/список/карточку в соответствие state (после hash-навигации)
function syncUI() {
  document.querySelectorAll("nav button").forEach(function (b) {
    b.classList.toggle("active", b.dataset.cat === state.cat);
  });
  mainEl.classList.toggle("home-view", state.cat === "home");
  // Мобильный: карточка открыта только когда в hash есть slug.
  // Иначе (в т.ч. при возврате назад из карточки) показываем список.
  mainEl.classList.toggle("show-detail", isMobile() && !!state.slug);
  searchEl.value = state.query = "";
  renderList();
  renderDetail();
}

window.addEventListener("hashchange", applyHash);
