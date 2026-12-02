"use strict";

// Домашний класс (Rabbit Hole) с собственной темой → её имя, иначе ""
function themeName(it) {
  if (it.devilTheme) return "devil";
  if (it.lichTheme) return "lich";
  if (it.tricksterTheme) return "trickster";
  return "";
}

function visible() {
  var q = state.query.trim().toLowerCase();
  // Пустой запрос — только текущий раздел; с запросом — весь сайт
  return window.PF1_ITEMS.filter(function (it) {
    if (!q) return it._cat === state.cat;
    return (
      (it.nameRu || "").toLowerCase().indexOf(q) >= 0 ||
      (it.nameEn || "").toLowerCase().indexOf(q) >= 0
    );
  });
}

// Заголовки разделов в результатах поиска
var CAT_TITLES = {
  classes: "⚔️ Классы",
  prestige: "🌟 Престижи",
  npc: "🎭 NPC",
  races: "🧝 Расы",
  traits: "✨ Штрихи",
  skills: "🎯 Навыки",
  spells: "🔮 Заклинания",
  rules: "📖 Правила",
};
// Разделы, списки которых показываются карточками (как на ttg.club)
var CARD_CATS = {
  classes: "⚔️",
  prestige: "🌟",
  npc: "🎭",
  races: "🧝",
  rules: "📖",
};

// Карточка/строка результата: data-cat нужен, чтобы клик открыл
// карточку нужного раздела (при поиске по всему сайту)
function itemHtml(it) {
  if (CARD_CATS[it._cat]) {
    var cls = "card" + (themeName(it) ? " " + themeName(it) + "-card" : "");
    var ico = it.image
      ? '<img src="' +
        escapeHtml(it.image) +
        '" alt="' +
        escapeHtml(it.nameRu) +
        '" loading="lazy" decoding="async">'
      : escapeHtml(CARD_CATS[it._cat]);
    var desc = shortDesc(it.lead || "", 110);
    return (
      '<button class="' +
      cls +
      '" data-slug="' +
      escapeHtml(it.slug) +
      '" data-cat="' +
      it._cat +
      '">' +
      '<span class="card-ico">' +
      ico +
      "</span>" +
      '<span class="card-title"><b>' +
      escapeHtml(it.nameRu) +
      "</b>" +
      '<span class="en">' +
      escapeHtml(it.nameEn || "") +
      "</span></span>" +
      (desc
        ? '<span class="card-desc">' + escapeHtml(desc) + "</span>"
        : "") +
      "</button>"
    );
  }
  return (
    '<div class="item" data-slug="' +
    escapeHtml(it.slug) +
    '" data-cat="' +
    it._cat +
    '"><span>' +
    escapeHtml(it.nameRu) +
    '</span><span class="en">' +
    escapeHtml(it.nameEn || "") +
    "</span></div>"
  );
}

// Глобальный поиск: результаты, сгруппированные по разделам
function renderSearchResults() {
  var q = state.query.trim().toLowerCase();
  var items = visible().sort(function (a, b) {
    return (
      DATA_CATS.indexOf(a._cat) - DATA_CATS.indexOf(b._cat) ||
      (themeName(b) ? 1 : 0) - (themeName(a) ? 1 : 0)
    );
  });
  var html = "";
  DATA_CATS.forEach(function (cat) {
    var group = items.filter(function (it) {
      return it._cat === cat;
    });
    if (!group.length) return;
    html +=
      '<div class="search-group"><h3>' +
      CAT_TITLES[cat] +
      "</h3>" +
      (CARD_CATS[cat]
        ? '<div class="card-grid">' +
          group.map(itemHtml).join("") +
          "</div>"
        : group.map(itemHtml).join("")) +
      "</div>";
  });
  if (html && DATA_CATS.some(function (c) { return !loadedCats[c]; }))
    html += '<div class="empty" style="padding:10px">Загрузка данных…</div>';
  listEl.innerHTML =
    html ||
    '<div class="empty" style="padding:20px">Ничего не найдено</div>';
}

function renderList() {
  // Поиск по сайту: единая выдача по всем разделам
  if (state.query.trim()) {
    renderSearchResults();
    return;
  }
  // Данные раздела ещё грузятся (ленивая загрузка)
  if (state.cat !== "home" && !loadedCats[state.cat]) {
    listEl.innerHTML =
      '<div class="empty" style="padding:20px">Загрузка данных…</div>';
    return;
  }
  var items = visible();
  // Домашние классы (Rabbit Hole) — всегда первыми в списке
  items.sort(function (a, b) {
    return (themeName(b) ? 1 : 0) - (themeName(a) ? 1 : 0);
  });

  // Заклинания: панель фильтров + отфильтрованный список
  if (state.cat === "spells") {
    renderSpellList();
    return;
  }

  // Карточная сетка для классов/престижей/NPC/рас: иконка/фото + описание
  if (CARD_CATS[state.cat]) {
    var html = items
      .map(function (it) {
        var cls =
          "card" +
          (themeName(it) ? " " + themeName(it) + "-card" : "") +
          (it.slug === state.slug ? " active" : "");
        var ico = it.image
          ? '<img src="' +
            escapeHtml(it.image) +
            '" alt="' +
            escapeHtml(it.nameRu) +
            '" loading="lazy" decoding="async">'
          : escapeHtml(CARD_CATS[state.cat]);
        var desc = shortDesc(
          // краткая запись: готовое первое предложение
          it.lead || "",
          110,
        );
        return (
          '<button class="' +
          cls +
          '" data-slug="' +
          escapeHtml(it.slug) +
          '" data-cat="' +
          it._cat +
          '">' +
          '<span class="card-ico">' +
          ico +
          "</span>" +
          '<span class="card-title"><b>' +
          escapeHtml(it.nameRu) +
          "</b>" +
          '<span class="en">' +
          escapeHtml(it.nameEn || "") +
          "</span></span>" +
          (desc
            ? '<span class="card-desc">' + escapeHtml(desc) + "</span>"
            : "") +
          "</button>"
        );
      })
      .join("");
    listEl.innerHTML = html
      ? '<div class="card-grid">' + html + "</div>"
      : '<div class="empty" style="padding:20px">Ничего не найдено</div>';
    return;
  }

  var listHtml = items
    .map(function (it) {
      var cls = "item" + (it.slug === state.slug ? " active" : "");
      return (
        '<div class="' +
        cls +
        '" data-slug="' +
        escapeHtml(it.slug) +
        '" data-cat="' +
        it._cat +
        '">' +
        "<span>" +
        escapeHtml(it.nameRu) +
        "</span>" +
        '<span class="en">' +
        escapeHtml(it.nameEn || "") +
        "</span></div>"
      );
    })
    .join("");
  listEl.innerHTML =
    listHtml ||
    '<div class="empty" style="padding:20px">Ничего не найдено</div>';
}
