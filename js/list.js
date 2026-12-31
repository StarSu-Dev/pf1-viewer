"use strict";

// Домашний класс (Rabbit Hole) с собственной темой → её имя, иначе ""
function themeName(it) {
  if (it.devilTheme) return "devil";
  if (it.lichTheme) return "lich";
  if (it.tricksterTheme) return "trickster";
  if (it.fallenAzataTheme) return "fallenAzata";
  return "";
}

function visible() {
  var q = state.query.trim().toLowerCase();
  // Пустой запрос — только текущий раздел; с запросом — весь сайт
  return window.PF1_ITEMS.filter(function (it) {
    if (!q) return it._cat === state.cat;
    return (
      (it.nameRu || "").toLowerCase().indexOf(q) >= 0 ||
      (it.nameEn || "").toLowerCase().indexOf(q) >= 0 ||
      (it.names || []).some(function (n) {
        return String(n).toLowerCase().indexOf(q) >= 0;
      }) ||
      (it.adventure || "").toLowerCase().indexOf(q) >= 0
    );
  });
}

// Заголовки разделов в результатах поиска
var CAT_TITLES = {
  classes: "⚔️ Классы",
  prestige: "🌟 Престижи",
  npc: "🎭 NPC",
  races: "🧝 Расы",
  bestiary: "🐉 Бестиарий",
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

// Иконки домашних классов в компактных карточках: их арты
// (фото/широкие иллюстрации) плохо читаются в квадрате 44×44
var THEME_ICONS = {
  devil: "😈",
  lich: "💀",
  trickster: "🃏",
  fallenAzata: "🪽",
};

function cardIconHtml(it, fallback) {
  var theme = themeName(it);
  if (theme && THEME_ICONS[theme]) return escapeHtml(THEME_ICONS[theme]);
  if (it.image)
    return (
      '<img src="' +
      escapeHtml(it.image) +
      '" alt="' +
      escapeHtml(it.nameRu) +
      '" loading="lazy" decoding="async">'
    );
  return escapeHtml(fallback);
}

// Существа сообщества открываются в разделе #/bestiary/community
function itemViewAttr(it) {
  if (
    it._cat === "bestiary" &&
    (it._custom ||
      it.bookAlias === "homebrew" ||
      it.book === "HB (Home Brew)")
  )
    return ' data-view="community"';
  return "";
}

// Карточка/строка результата: data-cat нужен, чтобы клик открыл
// карточку нужного раздела (при поиске по всему сайту)
function itemHtml(it) {
  if (CARD_CATS[it._cat]) {
    var cls = "card" + (themeName(it) ? " " + themeName(it) + "-card" : "");
    var ico = cardIconHtml(it, CARD_CATS[it._cat]);
    var desc = shortDesc(it.lead || "", 110);
    return (
      '<button class="' +
      cls +
      '" data-slug="' +
      escapeHtml(it.slug) +
      '" data-cat="' +
      it._cat +
      '"' +
      itemViewAttr(it) +
      '>' +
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
    '"' +
    itemViewAttr(it) +
    '><span>' +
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
      (themeName(b) ? 1 : 0) - (themeName(a) ? 1 : 0) ||
      (a.nameRu || "").localeCompare(b.nameRu || "", "ru")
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
  if (state.cat !== "home" && failedLoads[state.cat]) {
    listEl.innerHTML =
      '<div class="empty" style="padding:20px">Не удалось загрузить данные</div>';
    return;
  }
  var items = visible();
  // Домашние классы (Rabbit Hole) — всегда первыми в списке
  items.sort(function (a, b) {
    return (
      (themeName(b) ? 1 : 0) - (themeName(a) ? 1 : 0) ||
      (a.nameRu || "").localeCompare(b.nameRu || "", "ru")
    );
  });

  // Заклинания: панель фильтров + отфильтрованный список
  if (state.cat === "spells") {
    renderSpellList();
    return;
  }

  // Бестиарий: фильтры по типу, местности, КО и т.д. + список существ
  if (state.cat === "bestiary") {
    renderBeastList();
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
        var ico = cardIconHtml(it, CARD_CATS[state.cat]);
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
