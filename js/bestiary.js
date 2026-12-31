"use strict";

// ── Бестиарий ──────────────────────────────────────────────
// Список с фильтрами читает краткие записи из data/bestiary/index.js,
// карточка со статблоком — полный файл data/bestiary/<slug>.js.

var beastFilters = {
  q: "",
  type: "",
  terrain: "",
  climate: "",
  cr: "",
  role: "",
  book: "",
  letter: "",
};
var beastActiveView = null;

var BEAST_CR_FRACTIONS = {
  "0.125": "1/8",
  "0.167": "1/6",
  "0.25": "1/4",
  "0.333": "1/3",
  "0.5": "1/2",
};

// Свои существа комьюнити: источник всегда HB (Home Brew), плюс приключение.
var BEAST_CUSTOM_KEY = "pf1_beasts_custom_v1";
var BEAST_HB_BOOK = "HB (Home Brew)";
var BEAST_HB_ALIAS = "homebrew";
var BEAST_HB_ABBR = "HB";
var beastCustomFallback = [];
// Исходные общие HB-записи из viewer/data/bestiary/*.js:
// нужны, чтобы вернуть их после сброса локальных правок.
var beastSharedBase = {};

var BEAST_TRANSLIT = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh",
  з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
  п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts",
  ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e",
  ю: "yu", я: "ya",
};

function beastTranslit(s) {
  return String(s || "")
    .toLowerCase()
    .split("")
    .map(function (ch) {
      return Object.prototype.hasOwnProperty.call(BEAST_TRANSLIT, ch)
        ? BEAST_TRANSLIT[ch]
        : ch;
    })
    .join("");
}

function beastSlugBase(s) {
  return beastTranslit(s)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function beastNewSlug(nameRu, nameEn) {
  var base = beastSlugBase(nameEn || nameRu);
  if (!base) base = "beast-" + Date.now().toString(36);
  var slug = "hb-" + base;
  var used = {};
  window.PF1_ITEMS.forEach(function (x) {
    if (x._cat === "bestiary") used[x.slug] = 1;
  });
  beastCustomRead().forEach(function (x) {
    used[x.slug] = 1;
  });
  if (!used[slug]) return slug;
  var n = 2;
  while (used[slug + "-" + n]) n++;
  return slug + "-" + n;
}

function beastCustomRead() {
  try {
    var txt = window.localStorage.getItem(BEAST_CUSTOM_KEY);
    if (!txt) return beastCustomFallback.slice();
    var arr = JSON.parse(txt);
    if (!Array.isArray(arr)) return [];
    return arr.filter(function (x) {
      return x && typeof x === "object" && x.slug && x.nameRu;
    });
  } catch (e) {
    return beastCustomFallback.slice();
  }
}

function beastCustomWrite(list) {
  beastCustomFallback = list.slice();
  try {
    window.localStorage.setItem(BEAST_CUSTOM_KEY, JSON.stringify(list));
    return true;
  } catch (e) {
    // Переполнение хранилища важно показать пользователю; при недоступном
    // localStorage запись остаётся в памяти до перезагрузки.
    if (
      e &&
      (e.name === "QuotaExceededError" ||
        e.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
        e.code === 22 ||
        e.code === 1014)
    )
      return false;
    return true;
  }
}

function beastCustomRaw(slug) {
  return beastCustomRead().filter(function (x) {
    return x.slug === slug;
  })[0];
}

function beastNormalizeCustom(raw) {
  var copy = {};
  Object.keys(raw || {}).forEach(function (k) {
    if (k.charAt(0) !== "_") copy[k] = raw[k];
  });
  copy.book = BEAST_HB_BOOK;
  copy.bookAlias = BEAST_HB_ALIAS;
  copy.bookAbbreviation = BEAST_HB_ABBR;
  if (!copy.kind) copy.kind = "beast";
  if (copy.adventure == null) copy.adventure = "";
  else copy.adventure = String(copy.adventure).trim();
  if (!Array.isArray(copy.names) || !copy.names.length)
    copy.names = copy.nameRu ? [copy.nameRu] : [];
  return copy;
}

function beastAttachCustom() {
  if (!window.PF1_ITEMS) return;
  var list = beastCustomRead();
  var slugs = {};
  var items = window.PF1_ITEMS;
  list.forEach(function (raw) {
    var entry = beastNormalizeCustom(raw);
    if (!entry.slug || !entry.nameRu) return;
    slugs[entry.slug] = true;
    // Запоминаем общую HB-версию до того, как положим поверх неё локальную
    for (var i = 0; i < items.length; i++) {
      var cur = items[i];
      if (
        cur._cat === "bestiary" &&
        cur.slug === entry.slug &&
        !cur._custom &&
        beastIsHomebrew(cur)
      ) {
        beastSharedBase[entry.slug] = cur;
        break;
      }
    }
    entry._custom = true;
    addEntry("bestiary", entry);
  });
  for (var i = items.length - 1; i >= 0; i--) {
    if (
      items[i]._cat === "bestiary" &&
      items[i]._custom &&
      !slugs[items[i].slug]
    ) {
      var slug = items[i].slug;
      var base = beastSharedBase[slug];
      delete window.PF1_FULL["bestiary/" + slug];
      if (base) {
        // Сброс правки: возвращаем общее существо сообщества на место
        items.splice(i, 1, base);
        if (!base._partial) window.PF1_FULL["bestiary/" + slug] = true;
      } else {
        items.splice(i, 1);
      }
    }
  }
}

function beastIsHomebrew(it) {
  return !!(it && (it.bookAlias === BEAST_HB_ALIAS || it.book === BEAST_HB_BOOK));
}

function beastHasShared(slug) {
  if (beastSharedBase[slug]) return true;
  return window.PF1_ITEMS.some(function (x) {
    return (
      x._cat === "bestiary" &&
      x.slug === slug &&
      !x._custom &&
      beastIsHomebrew(x)
    );
  });
}

function beastAdventure(it) {
  return String((it && it.adventure) || "").trim();
}

function beastBookLabel(it) {
  var book = (it && it.book) || "";
  if (!book) return "";
  var abbr = it.bookAbbreviation || "";
  if (!abbr || book === abbr || book.indexOf(abbr + " (") === 0) return book;
  return book + " (" + abbr + ")";
}

function beastCrKey(cr) {
  if (cr === null || cr === undefined) return "";
  return String(Math.round(Number(cr) * 1000) / 1000);
}

function beastCrText(cr) {
  var key = beastCrKey(cr);
  if (!key) return "—";
  return BEAST_CR_FRACTIONS[key] || key;
}

function beastItems() {
  return window.PF1_ITEMS.filter(function (x) {
    return x._cat === "bestiary";
  });
}

function beastIsCommunity(it) {
  return !!(it && (it._custom || beastIsHomebrew(it)));
}

function beastCommunityItems() {
  return beastItems().filter(beastIsCommunity);
}

function beastListItems() {
  var community = state.view === "community";
  return beastItems().filter(function (it) {
    return community ? beastIsCommunity(it) : !beastIsCommunity(it);
  });
}

function beastResetFilters() {
  beastFilters = {
    q: "",
    type: "",
    terrain: "",
    climate: "",
    cr: "",
    role: "",
    book: "",
    letter: "",
  };
}

function beastSortKey(it) {
  return String(it.nameRu || "")
    .toLowerCase()
    .replace(/ё/g, "е");
}

function beastNames(it) {
  var names = [it.nameRu || ""];
  (it.names || []).forEach(function (n) {
    if (n && names.indexOf(n) < 0) names.push(n);
  });
  return names;
}

// При фильтре по букве показываем то название, которое на неё начинается
function beastDisplayName(it) {
  var letter = beastFilters.letter;
  if (letter) {
    var hit = beastNames(it).filter(function (n) {
      return n.charAt(0).toUpperCase() === letter;
    })[0];
    if (hit) return hit;
  }
  return it.nameRu || "";
}

function filteredBeasts() {
  var f = beastFilters;
  var q = f.q.trim().toLowerCase();
  return beastListItems()
    .filter(function (it) {
      if (q) {
        var hay = [it.nameRu || "", it.nameEn || "", it.adventure || ""]
          .concat(it.names || [])
          .join(" ")
          .toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      if (f.type && (!it.creatureType || it.creatureType.alias !== f.type))
        return false;
      if (
        f.terrain &&
        (!it.terrain || it.terrain.alias !== f.terrain)
      )
        return false;
      if (
        f.climate &&
        (!it.climate || it.climate.alias !== f.climate)
      )
        return false;
      if (f.cr) {
        if (f.cr === "__none__") {
          if (it.cr !== null && it.cr !== undefined) return false;
        } else if (beastCrKey(it.cr) !== f.cr) return false;
      }
      if (f.role) {
        if (f.role === "__none__") {
          if (it.roles && it.roles.length) return false;
        } else if (
          !(it.roles || []).some(function (r) {
            return r.alias === f.role;
          })
        )
          return false;
      }
      if (f.book) {
        if (f.book === "__unique__") {
          if (!it.isUnique) return false;
        } else if (it.bookAlias !== f.book) return false;
      }
      if (f.letter) {
        var hit = beastNames(it).some(function (n) {
          return n.charAt(0).toUpperCase() === f.letter;
        });
        if (!hit) return false;
      }
      return true;
    })
    .sort(function (a, b) {
      return (
        beastSortKey(a).localeCompare(beastSortKey(b), "ru") ||
        String(a.nameRu || "").localeCompare(String(b.nameRu || ""), "ru")
      );
    });
}

// ── Фильтры: списки значений из данных ─────────────────────
function beastRefList(items, pick) {
  var map = {};
  items.forEach(function (it) {
    (pick(it) || []).forEach(function (r) {
      if (r && r.alias && !(r.alias in map)) map[r.alias] = r.name || r.alias;
    });
  });
  return Object.keys(map)
    .map(function (alias) {
      return { alias: alias, name: map[alias] };
    })
    .sort(function (a, b) {
      return a.name.localeCompare(b.name, "ru");
    });
}

function beastCrChoices(items) {
  var map = {};
  items.forEach(function (it) {
    if (it.cr !== null && it.cr !== undefined) map[beastCrKey(it.cr)] = it.cr;
  });
  var choices = Object.keys(map)
    .sort(function (a, b) {
      return Number(a) - Number(b);
    })
    .map(function (k) {
      return { alias: k, name: "КО " + beastCrText(map[k]) };
    });
  if (
    items.some(function (it) {
      return it.cr === null || it.cr === undefined;
    })
  )
    choices.push({ alias: "__none__", name: "Без КО" });
  return choices;
}

function beastRoleChoices(items) {
  var choices = beastRefList(items, function (it) {
    return it.roles;
  });
  if (
    items.some(function (it) {
      return !it.roles || !it.roles.length;
    })
  )
    choices.push({ alias: "__none__", name: "Без роли" });
  return choices;
}

function beastBookChoices(items) {
  var map = {};
  var unique = 0;
  items.forEach(function (it) {
    if (it.isUnique) unique++;
    if (!it.bookAlias) return;
    if (!map[it.bookAlias])
      map[it.bookAlias] = {
        alias: it.bookAlias,
        name: it.book || it.bookAlias,
        count: 0,
      };
    map[it.bookAlias].count++;
  });
  var choices = [{ alias: "__unique__", name: "Только уникальные (" + unique + ")" }];
  Object.keys(map)
    .map(function (k) {
      return map[k];
    })
    .sort(function (a, b) {
      return a.name.localeCompare(b.name, "ru");
    })
    .forEach(function (b) {
      choices.push({
        alias: b.alias,
        name: b.name + " (" + b.count + ")",
      });
    });
  return choices;
}

function beastLetterChoices(items) {
  var set = {};
  items.forEach(function (it) {
    beastNames(it).forEach(function (n) {
      var ch = n.charAt(0).toUpperCase();
      if (/[А-ЯЁA-Z]/.test(ch)) set[ch] = 1;
    });
  });
  return Object.keys(set)
    .sort(function (a, b) {
      return a.localeCompare(b, "ru");
    })
    .map(function (ch) {
      return { alias: ch, name: ch };
    });
}

function beastSelectHtml(id, placeholder, choices, current) {
  return (
    '<select id="' +
    id +
    '"><option value="">' +
    escapeHtml(placeholder) +
    "</option>" +
    choices
      .map(function (c) {
        return (
          '<option value="' +
          escapeHtml(c.alias) +
          '"' +
          (current === c.alias ? " selected" : "") +
          ">" +
          escapeHtml(c.name) +
          "</option>"
        );
      })
      .join("") +
    "</select>"
  );
}

// ── Список ─────────────────────────────────────────────────
function beastRowHtml(it) {
  var sub = [];
  if (it.creatureType) sub.push(it.creatureType.name);
  if (it.cr !== null && it.cr !== undefined) sub.push("КО " + beastCrText(it.cr));
  if (it.isUnique) sub.push("уникальный");
  if (beastIsHomebrew(it)) {
    sub.push(BEAST_HB_BOOK);
    if (beastAdventure(it)) sub.push("«" + beastAdventure(it) + "»");
  }
  return (
    '<div class="item beast-item' +
    (it._custom ? " beast-homebrew" : "") +
    (it.slug === state.slug ? " active" : "") +
    '" data-slug="' +
    escapeHtml(it.slug) +
    '" data-cat="bestiary"' +
    (beastIsCommunity(it) ? ' data-view="community"' : "") +
    ">" +
    '<span class="beast-row-main"><span class="beast-name">' +
    escapeHtml(beastDisplayName(it)) +
    "</span>" +
    (sub.length
      ? '<span class="beast-sub">' + escapeHtml(sub.join(" · ")) + "</span>"
      : "") +
    '</span><span class="en">' +
    escapeHtml(it.nameEn || "") +
    "</span></div>"
  );
}

function beastResultsHtml() {
  var items = filteredBeasts();
  var html = items.map(beastRowHtml).join("");
  var empty = "Ничего не найдено";
  if (!items.length && !beastListItems().length && state.view === "community")
    empty = "Существ сообщества пока нет — создайте первое!";
  return (
    '<div class="beast-count">Найдено: ' +
    items.length +
    "</div>" +
    (html ||
      '<div class="empty" style="padding:20px">' + empty + "</div>")
  );
}

function updateBeastResults() {
  var el = document.getElementById("beastResults");
  if (el) el.innerHTML = beastResultsHtml();
}

function renderBeastList() {
  var view = state.view === "community" ? "community" : "official";
  if (beastActiveView !== view) {
    beastActiveView = view;
    beastResetFilters();
  }
  var items = beastListItems();
  var communityCount = beastCommunityItems().length;
  var f = beastFilters;
  listEl.innerHTML =
    '<div class="beast-filters">' +
    '<div class="beast-view-head' +
    (view === "community" ? " community" : "") +
    '">' +
    (view === "community"
      ? "<b>🐉 Бестии сообщества</b><span>Источник: HB (Home Brew)</span>"
      : "<b>📚 Бестиарий Pathfinder</b><span>Официальные существа</span>") +
    "</div>" +
    '<input id="beastQ" type="search" placeholder="Название существа…" value="' +
    escapeHtml(f.q) +
    '">' +
    '<div class="beast-filter-grid">' +
    beastSelectHtml(
      "beastType",
      "Любой тип",
      beastRefList(items, function (it) {
        return it.creatureType ? [it.creatureType] : [];
      }),
      f.type,
    ) +
    beastSelectHtml(
      "beastTerrain",
      "Любая местность",
      beastRefList(items, function (it) {
        return it.terrain ? [it.terrain] : [];
      }),
      f.terrain,
    ) +
    beastSelectHtml(
      "beastClimate",
      "Любой климат",
      beastRefList(items, function (it) {
        return it.climate ? [it.climate] : [];
      }),
      f.climate,
    ) +
    beastSelectHtml("beastCr", "Любой КО", beastCrChoices(items), f.cr) +
    beastSelectHtml("beastRole", "Любая роль", beastRoleChoices(items), f.role) +
    beastSelectHtml(
      "beastLetter",
      "Любая буква",
      beastLetterChoices(items),
      f.letter,
    ) +
    "</div>" +
    beastSelectHtml(
      "beastBook",
      "Все источники",
      beastBookChoices(items),
      f.book,
    ) +
    '<div class="beast-filter-actions">' +
    (view === "community"
      ? '<button type="button" id="beastNew" class="beast-new-btn">＋ Создать существо</button>' +
        '<button type="button" id="beastOfficial">← Pathfinder</button>'
      : '<button type="button" id="beastCommunity" class="beast-new-btn">🐉 Бестии сообщества (' +
        communityCount +
        ")</button>") +
    '<button type="button" id="beastReset">сбросить фильтры</button>' +
    "</div>" +
    "</div>" +
    '<div id="beastResults">' +
    beastResultsHtml() +
    "</div>";
}

// Фильтры перерисовывают только выдачу — ввод и фокус не сбрасываются
listEl.addEventListener("input", function (e) {
  if (e.target.id !== "beastQ") return;
  beastFilters.q = e.target.value;
  updateBeastResults();
});
listEl.addEventListener("change", function (e) {
  var map = {
    beastType: "type",
    beastTerrain: "terrain",
    beastClimate: "climate",
    beastCr: "cr",
    beastRole: "role",
    beastBook: "book",
    beastLetter: "letter",
  };
  if (!map[e.target.id]) return;
  beastFilters[map[e.target.id]] = e.target.value;
  updateBeastResults();
});
listEl.addEventListener("click", function (e) {
  if (e.target.closest("#beastCommunity")) {
    state.cat = "bestiary";
    state.view = "community";
    state.slug = null;
    state.arch = "none";
    updateHash();
    return;
  }
  if (e.target.closest("#beastOfficial")) {
    state.cat = "bestiary";
    state.view = "";
    state.slug = null;
    state.arch = "none";
    updateHash();
    return;
  }
  if (e.target.closest("#beastNew")) {
    state.cat = "bestiary";
    state.view = "community";
    state.slug = "new";
    state.arch = "none";
    if (isMobile()) mainEl.classList.add("show-detail");
    updateHash();
    return;
  }
  if (e.target.id !== "beastReset") return;
  beastResetFilters();
  renderList();
});

// ── Карточка существа ──────────────────────────────────────
function beastSigned(n) {
  if (n === null || n === undefined) return "—";
  return (n >= 0 ? "+" : "") + n;
}
function beastBase(n) {
  if (n === null || n === undefined) return "—";
  return n > 0 ? "+" + n : String(n);
}
function beastAbilityVal(n) {
  if (n === null || n === undefined || n === 0) return "—";
  return String(n);
}
function beastFeet(s) {
  return /^\d+$/.test(String(s)) ? s + " футов" : String(s);
}

function beastAbilityMod(v) {
  return v ? Math.floor((v - 10) / 2) : 0;
}

function beastSizeMod(alias) {
  switch (alias) {
    case "fine":
      return 8;
    case "diminutive":
      return 4;
    case "tiny":
      return 2;
    case "small":
      return 1;
    case "medium":
      return 0;
    case "largeTall":
    case "largeLong":
      return -1;
    case "hugeTall":
    case "hugeLong":
      return -2;
    case "gargantuanTall":
    case "gargantuanLong":
      return -4;
    case "colossalTall":
    case "colossalLong":
      return -8;
    default:
      return 0;
  }
}

function beastAcHtml(it) {
  if (it.acString) return escapeHtml(it.acString);
  var dexMod = beastAbilityMod(it.dexterity);
  if (it.maxAcDexterity != null && it.maxAcDexterity < dexMod)
    dexMod = it.maxAcDexterity;
  var sizeMod = beastSizeMod(it.size ? it.size.alias : "");
  var v = function (x) {
    return x || 0;
  };
  var total =
    10 +
    dexMod +
    sizeMod +
    v(it.acNatural) +
    v(it.acArmor) +
    v(it.acShield) +
    v(it.acDodge) +
    v(it.acDeflection) +
    v(it.acInsight) +
    v(it.acRage) +
    v(it.acWisdom) +
    v(it.acProfane) +
    v(it.acMonk);
  var touch =
    10 +
    dexMod +
    sizeMod +
    v(it.acDodge) +
    v(it.acDeflection) +
    v(it.acInsight) +
    v(it.acRage) +
    v(it.acWisdom) +
    v(it.acProfane) +
    v(it.acMonk);
  var flat =
    10 +
    (dexMod < 0 ? dexMod : 0) +
    sizeMod +
    v(it.acNatural) +
    v(it.acArmor) +
    v(it.acShield) +
    v(it.acDeflection) +
    v(it.acInsight) +
    v(it.acRage) +
    v(it.acProfane);
  var parts = [];
  if (v(it.acNatural)) parts.push("+" + it.acNatural + " естественная броня");
  if (dexMod !== 0) parts.push((dexMod > 0 ? "+" : "") + dexMod + " Лвк");
  if (v(it.acWisdom)) parts.push("+" + it.acWisdom + " Мдр");
  if (v(it.acArmor)) parts.push("+" + it.acArmor + " броня");
  if (v(it.acShield)) parts.push("+" + it.acShield + " щит");
  if (v(it.acDodge)) parts.push("+" + it.acDodge + " уклонение");
  if (v(it.acDeflection)) parts.push("+" + it.acDeflection + " отражение");
  if (v(it.acInsight)) parts.push("+" + it.acInsight + " интуитивный");
  if (v(it.acMonk)) parts.push("+" + it.acMonk + " монах");
  if (sizeMod !== 0)
    parts.push((sizeMod > 0 ? "+" : "") + sizeMod + " размер");
  if (v(it.acRage)) parts.push("+" + it.acRage + " ярость");
  if (v(it.acProfane)) parts.push("+" + it.acProfane + " нечестивый");
  var extra = parts.join(", ");
  if (it.acDescription)
    extra += (extra ? "; " : "") + it.acDescription;
  return escapeHtml(
    total +
      ", касание " +
      touch +
      ", врасплох " +
      flat +
      (extra ? " (" + extra + ")" : ""),
  );
}

// Текст из парсера: абзацы, «• » списки и «## » подзаголовки
function beastRichText(text, extraClass) {
  if (!text) return "";
  var s = escapeHtml(text).replace(
    /(^|\n)##[ \t]+([^\n]+)/g,
    '$1<span class="beast-subhead">$2</span>',
  );
  return (
    '<div class="beast-text' +
    (extraClass ? " " + extraClass : "") +
    '">' +
    s +
    "</div>"
  );
}

function renderBeast(it) {
  var h = '<div class="content beast-card">';
  h += '<span class="back-link" id="backToList">← к списку</span>';
  h +=
    "<h2>" +
    escapeHtml(it.nameRu) +
    '<span class="kind-badge">бестиарий</span>' +
    (beastIsHomebrew(it) ? '<span class="beast-hb">HB</span>' : "") +
    (it.isUnique ? '<span class="beast-unique">уникальный</span>' : "") +
    "</h2>";

  var enParts = [];
  if (it.nameEn) enParts.push(escapeHtml(it.nameEn));
  if (beastIsHomebrew(it)) {
    enParts.push(
      '<span class="beast-hb-src">' + escapeHtml(BEAST_HB_BOOK) + "</span>",
    );
    if (beastAdventure(it))
      enParts.push(
        'Приключение: «<span class="beast-adventure">' +
          escapeHtml(beastAdventure(it)) +
          "</span>»",
      );
  } else {
    if (it.book) enParts.push(escapeHtml(beastBookLabel(it)));
  }
  h += '<div class="en-name">' + enParts.join(" · ") + "</div>";
  if (beastIsCommunity(it)) {
    var hasShared = beastHasShared(it.slug);
    var hasLocal = !!beastCustomRaw(it.slug);
    h +=
      '<div class="beast-actions">' +
      '<button type="button" class="beast-btn" id="beastEdit">Редактировать</button>' +
      '<button type="button" class="beast-btn" id="beastExport">Скачать .js</button>';
    if (hasLocal && hasShared)
      h +=
        '<button type="button" class="beast-btn danger" id="beastDelete">Сбросить изменения</button>';
    else if (hasLocal)
      h +=
        '<button type="button" class="beast-btn danger" id="beastDelete">Удалить</button>';
    h += "</div>";
  }
  h += beastGalleryHtml(it);

  // Быстрые факты
  var facts = [];
  if (it.cr !== null && it.cr !== undefined)
    facts.push({ lbl: "КО", val: beastCrText(it.cr) });
  if (it.exp) facts.push({ lbl: "Опыт", val: String(it.exp) });
  if (it.creatureType)
    facts.push({ lbl: "Тип", val: it.creatureType.name });
  if (it.size) facts.push({ lbl: "Размер", val: it.size.name });
  if (facts.length) {
    h +=
      '<div class="quick-facts beast-facts">' +
      facts
        .map(function (f) {
          return (
            '<span class="qf"><span class="lbl">' +
            escapeHtml(f.lbl) +
            "</span>" +
            escapeHtml(f.val) +
            "</span>"
          );
        })
        .join("") +
      "</div>";
  }

  if (it.parent) {
    h +=
      '<p class="beast-rel"><b>Категория:</b> <a href="#/bestiary/' +
      escapeHtml(it.parent.alias) +
      '">' +
      escapeHtml(it.parent.name) +
      "</a></p>";
  }
  var alts = (it.names || []).filter(function (n) {
    return n !== it.nameRu;
  });
  if (alts.length)
    h +=
      '<p class="beast-rel"><b>Другие наименования:</b> ' +
      alts.map(escapeHtml).join(", ") +
      "</p>";
  if (it.childs && it.childs.length) {
    var childs = it.childs.slice().sort(function (a, b) {
      return a.name.toLowerCase().localeCompare(b.name.toLowerCase(), "ru");
    });
    h +=
      '<p class="beast-rel"><b>' +
      (it.rootPageDescription ? "Представители" : "Другие представители") +
      ":</b> " +
      childs
        .map(function (c) {
          return (
            '<a href="#/bestiary/' +
            escapeHtml(c.alias) +
            '">' +
            escapeHtml(c.name) +
            "</a>"
          );
        })
        .join(", ") +
      "</p>";
  }
  if (it.animalCompanion && it.animalCompanion.length) {
    it.animalCompanion.forEach(function (ac) {
      h +=
        '<p class="beast-rel">' +
        escapeHtml(it.nameRu) +
        " как " +
        escapeHtml(String(ac.typeName || "").toLowerCase()) +
        "</p>";
    });
  }

  if (it.description)
    h += '<p class="beast-intro">' + escapeHtml(it.description) + "</p>";

  // Страницы-категории (ангелы, драконы): описание и/или готовый статблок
  if (it.rootPageDescription)
    h += beastRichText(it.rootPageDescription, "beast-desc");

  var hasStats = !!(
    it.fullCreatureType ||
    it.acString ||
    it.hitPoints !== undefined ||
    it.fortitude !== undefined ||
    it.strength !== undefined ||
    it.dexterity !== undefined ||
    it.speed ||
    it.meleeAttacks ||
    it.rangedAttacks ||
    it.specialAttacks ||
    it.baseAttack !== undefined
  );

  if (hasStats) {
    function statLine(label, value) {
      if (!value) return "";
      return (
        '<p class="beast-stat"><b>' +
        label +
        ":</b> " +
        value +
        ".</p>"
      );
    }

    var rolesText =
      it.roles && it.roles.length
        ? it.roles
            .map(function (r) {
              return r.name;
            })
            .join(", ")
        : "Без роли";
    h += '<p class="beast-stat"><b>Роль:</b> ' + escapeHtml(rolesText) + "</p>";
    if (it.fullCreatureType)
      h +=
        '<p class="beast-stat beast-type">' +
        escapeHtml(it.fullCreatureType) +
        "</p>";

    var initParts = [];
    if (it.initiative !== undefined)
      initParts.push("<b>Иниц.:</b> " + escapeHtml(beastSigned(it.initiative)));
    if (it.senses)
      initParts.push("<b>Восприятие:</b> " + escapeHtml(it.senses));
    if (it.perception !== undefined)
      initParts.push(
        "Внимание " +
          escapeHtml(
            beastSigned(it.perception) +
              (it.perceptionComment
                ? " (" + it.perceptionComment + ")"
                : ""),
          ),
      );
    if (initParts.length)
      h += '<p class="beast-stat">' + initParts.join("; ") + "</p>";
    if (it.aura) h += statLine("Аура", escapeHtml(it.aura));

    h += '<h3 class="beast-sec">Защита</h3>';
    h += '<p class="beast-stat"><b>КБ:</b> ' + beastAcHtml(it) + ".</p>";

    var hpParts = [];
    if (it.hitPoints !== undefined)
      hpParts.push(
        String(it.hitPoints) +
          (it.hitPointsDescription
            ? " (" + escapeHtml(it.hitPointsDescription) + ")"
            : ""),
      );
    if (it.fastHealing)
      hpParts.push("быстрое исцеление " + escapeHtml(it.fastHealing));
    if (it.regeneration)
      hpParts.push("регенерация " + escapeHtml(it.regeneration));
    if (it.hitPointsComment)
      hpParts.push(escapeHtml(it.hitPointsComment));
    if (hpParts.length)
      h += '<p class="beast-stat"><b>ПЗ:</b> ' + hpParts.join("; ") + ".</p>";

    if (
      it.fortitude !== undefined ||
      it.reflex !== undefined ||
      it.will !== undefined
    ) {
      var saves = [];
      if (it.fortitude !== undefined)
        saves.push("<b>Стойкость</b> " + escapeHtml(beastSigned(it.fortitude)));
      if (it.reflex !== undefined)
        saves.push("<b>Реакция</b> " + escapeHtml(beastSigned(it.reflex)));
      if (it.will !== undefined)
        saves.push(
          "<b>Воля</b> " +
            escapeHtml(beastSigned(it.will)) +
            (it.willComment ? "; " + escapeHtml(it.willComment) : ""),
        );
      h += '<p class="beast-stat">' + saves.join(", ") + ".</p>";
    }

    h += statLine("Защитные способности", escapeHtml(it.defensiveAbilities));
    h += statLine("СУ", escapeHtml(it.damageResist));
    h += statLine("Невосприимчивость", escapeHtml(it.immune));
    h += statLine("Устойчивость", escapeHtml(it.resist));
    if (it.spellResist !== undefined)
      h += statLine(
        "УкМ",
        escapeHtml(
          String(it.spellResist) +
            (it.spellResistComment
              ? " (" + it.spellResistComment + ")"
              : ""),
        ),
      );
    h += statLine("Слабые стороны", escapeHtml(it.weaknesses));

    h += '<h3 class="beast-sec">Атака</h3>';
    h += statLine("Скорость", escapeHtml(it.speed));
    h += statLine("В ближнем бою", escapeHtml(it.meleeAttacks));
    h += statLine("Дистанционная", escapeHtml(it.rangedAttacks));
    h +=
      '<p class="beast-stat"><b>Занимаемое пространство:</b> ' +
      escapeHtml(beastFeet(it.space || "5")) +
      "; <b>Зона досягаемости:</b> " +
      escapeHtml(beastFeet(it.reach || "5")) +
      ".</p>";
    h += statLine("Особые атаки", escapeHtml(it.specialAttacks));

    if (it.spellLikeAbilities) h += beastRichText(it.spellLikeAbilities);
    if (it.spellsPrepared) h += beastRichText(it.spellsPrepared);
    if (it.spellsKnown) h += beastRichText(it.spellsKnown);
    if (it.domains) {
      h +=
        '<p class="beast-stat beast-note"><sup>СФ</sup> — заклинание сферы;</p>';
      h += statLine("Сферы", escapeHtml(it.domains));
    }
    h += statLine("Покровитель", escapeHtml(it.patron));
    if (it.spirit || it.wanderingSpirit) {
      h +=
        '<p class="beast-stat beast-note"><sup>Д</sup> — заклинание духа;</p>';
      h += statLine("Дух", escapeHtml(it.spirit));
      h += statLine("Блуждающий дух", escapeHtml(it.wanderingSpirit));
    }
    h += statLine("Наследие", escapeHtml(it.bloodline));
    h += statLine("Специализация", escapeHtml(it.school));
    h += statLine("Исключённые школы", escapeHtml(it.oppositionSchools));
    h += statLine("Тайна", escapeHtml(it.mystery));

    if (it.beforeCombat || it.duringCombat || it.morale) {
      h += '<h3 class="beast-sec">Тактика</h3>';
      h += statLine("Перед боем", escapeHtml(it.beforeCombat));
      h += statLine("В бою", escapeHtml(it.duringCombat));
      h += statLine("Боевой дух", escapeHtml(it.morale));
    }

    if (it.baseParameters)
      h +=
        '<h3 class="beast-sec">Базовые параметры</h3>' +
        beastRichText(it.baseParameters);

    h += '<h3 class="beast-sec">Параметры</h3>';
    h +=
      '<p class="beast-stat"><b>Сил:</b> ' +
      beastAbilityVal(it.strength) +
      ", <b>Лвк:</b> " +
      beastAbilityVal(it.dexterity) +
      ", <b>Вын:</b> " +
      beastAbilityVal(it.constitution) +
      ", <b>Инт:</b> " +
      beastAbilityVal(it.intelligence) +
      ", <b>Мдр:</b> " +
      beastAbilityVal(it.wisdom) +
      ", <b>Хар:</b> " +
      beastAbilityVal(it.charisma) +
      ".</p>";

    if (it.baseAttack !== undefined) {
      var cmb =
        it.combatManeuverBonus !== undefined
          ? escapeHtml(beastBase(it.combatManeuverBonus)) +
            (it.combatManeuverBonusComment
              ? " (" + escapeHtml(it.combatManeuverBonusComment) + ")"
              : "")
          : "-";
      var cmd =
        it.combatManeuverDefense !== undefined
          ? String(it.combatManeuverDefense) +
            (it.combatManeuverDefenseComment
              ? " (" + escapeHtml(it.combatManeuverDefenseComment) + ")"
              : "")
          : "-";
      h +=
        '<p class="beast-stat"><b>БМА:</b> ' +
        escapeHtml(beastBase(it.baseAttack)) +
        "; <b>МБМ:</b> " +
        cmb +
        "; <b>ЗБМ:</b> " +
        cmd +
        ".</p>";
    }

    h += statLine("Черты", escapeHtml(it.feats));
    h += statLine("Навыки", escapeHtml(it.skills));
    h += statLine("Модификаторы народа", escapeHtml(it.skillsRacialModifiers));
    h += statLine("Языки", escapeHtml(it.languages));
    h += statLine("ОС", escapeHtml(it.specialQualities));
    h += statLine("Боевое снаряжение", escapeHtml(it.combatGear));
    h += statLine("Прочее снаряжение", escapeHtml(it.otherGear));
    h += statLine("Снаряжение", escapeHtml(it.gear));
    h += statLine("Книга заклинаний", escapeHtml(it.spellbook));

    if (
      it.terrain ||
      it.climate ||
      it.environment ||
      it.organization ||
      it.treasure
    ) {
      h += '<h3 class="beast-sec">Экология</h3>';
      h += statLine("Местность", escapeHtml(it.terrain ? it.terrain.name : ""));
      h += statLine("Климат", escapeHtml(it.climate ? it.climate.name : ""));
      h += statLine("Среда обитания", escapeHtml(it.environment));
      h += statLine("Численность", escapeHtml(it.organization));
      h += statLine("Сокровища", escapeHtml(it.treasure));
    }

    if (it.specialAbilities) {
      h += '<h3 class="beast-sec">Особые способности</h3>';
      h += beastRichText(it.specialAbilities);
    }
  }

  if (it.fullDescription)
    h += beastRichText(it.fullDescription, "beast-desc");

  if (it.constructionDescription) {
    var cname =
      it.parent && it.parent.alias === "leshy" ? "Выращивание" : "Создание";
    h +=
      '<h3 class="beast-sec">' +
      cname +
      "</h3>" +
      beastRichText(it.constructionDescription);
    if (
      it.constructionCasterLevel !== undefined ||
      it.constructionPrice !== undefined ||
      it.constructionPriceComment
    ) {
      h +=
        '<p class="beast-stat"><b>УЗ</b> ' +
        (it.constructionCasterLevel || 0) +
        "; <b>Цена</b> " +
        (it.constructionPrice || 0) +
        " зм" +
        (it.constructionPriceComment
          ? " (" + escapeHtml(it.constructionPriceComment) + ")"
          : "") +
        ".</p>";
    }
    if (
      it.constructionRequirements ||
      it.constructionSkill ||
      it.costPrice !== undefined ||
      it.costPriceComment
    ) {
      h += '<h3 class="beast-sec">' + cname + "</h3>";
      if (it.constructionRequirements)
        h +=
          '<p class="beast-stat"><b>Требования:</b> ' +
          escapeHtml(it.constructionRequirements) +
          ";</p>";
      if (it.constructionSkill)
        h +=
          '<p class="beast-stat"><b>Навык:</b> ' +
          escapeHtml(it.constructionSkill) +
          ";</p>";
      h +=
        '<p class="beast-stat"><b>Стоимость:</b> ' +
        (it.costPrice || 0) +
        " зм" +
        (it.costPriceComment
          ? " (" + escapeHtml(it.costPriceComment) + ")"
          : "") +
        ".</p>";
    }
  }

  return h + "</div>";
}


// ── Создание и редактирование своих существ (HB) ──────────
function beastFormInput(label, name, value, opts) {
  opts = opts || {};
  var val = value === undefined || value === null ? "" : String(value);
  var attrs = ' name="' + escapeHtml(name) + '"';
  attrs += ' type="' + escapeHtml(opts.type || "text") + '"';
  if (opts.list) attrs += ' list="' + escapeHtml(opts.list) + '"';
  if (opts.placeholder)
    attrs += ' placeholder="' + escapeHtml(opts.placeholder) + '"';
  if (opts.step) attrs += ' step="' + escapeHtml(opts.step) + '"';
  if (opts.required) attrs += " required";
  return (
    '<label class="beast-field' +
    (opts.wide ? " beast-field-wide" : "") +
    '"><span class="beast-field-label">' +
    escapeHtml(label) +
    (opts.hint ? " <em>" + escapeHtml(opts.hint) + "</em>" : "") +
    "</span><input" +
    attrs +
    ' value="' +
    escapeHtml(val) +
    '"></label>'
  );
}

function beastFormTextarea(label, name, value, opts) {
  opts = opts || {};
  var val = value === undefined || value === null ? "" : String(value);
  return (
    '<label class="beast-field beast-field-wide"><span class="beast-field-label">' +
    escapeHtml(label) +
    (opts.hint ? " <em>" + escapeHtml(opts.hint) + "</em>" : "") +
    '</span><textarea name="' +
    escapeHtml(name) +
    '" rows="' +
    (opts.rows || 3) +
    '" placeholder="' +
    escapeHtml(opts.placeholder || "") +
    '">' +
    escapeHtml(val) +
    "</textarea></label>"
  );
}

function beastFormSelect(label, name, choices, value, placeholder) {
  var opts = choices
    .map(function (c) {
      return (
        '<option value="' +
        escapeHtml(c.alias) +
        '"' +
        (value === c.alias ? " selected" : "") +
        ">" +
        escapeHtml(c.name) +
        "</option>"
      );
    })
    .join("");
  return (
    '<label class="beast-field"><span class="beast-field-label">' +
    escapeHtml(label) +
    '</span><select name="' +
    escapeHtml(name) +
    '"><option value="">' +
    escapeHtml(placeholder) +
    "</option>" +
    opts +
    "</select></label>"
  );
}

function beastFormDatalist(id, refs) {
  return (
    '<datalist id="' +
    escapeHtml(id) +
    '">' +
    refs
      .map(function (r) {
        return '<option value="' + escapeHtml(r.name) + '"></option>';
      })
      .join("") +
    "</datalist>"
  );
}

function beastFormRefs(field) {
  return beastRefList(beastItems(), function (it) {
    return it[field] ? [it[field]] : [];
  });
}

function beastFormRolesHtml(items, current) {
  var choices = beastRoleChoices(items).filter(function (c) {
    return c.alias !== "__none__";
  });
  var cur = {};
  (current || []).forEach(function (r) {
    if (r && r.alias) cur[r.alias] = 1;
  });
  return (
    '<div class="beast-field beast-field-wide"><span class="beast-field-label">Роли</span><div class="beast-role-checks">' +
    choices
      .map(function (c) {
        return (
          '<label class="beast-role-check"><input type="checkbox" name="roles" value="' +
          escapeHtml(c.alias) +
          '"' +
          (cur[c.alias] ? " checked" : "") +
          "><span>" +
          escapeHtml(c.name) +
          "</span></label>"
        );
      })
      .join("") +
    "</div></div>"
  );
}

var BEAST_MAX_IMAGES = 6;
var BEAST_IMAGE_MAX_SIDE = 1280;
var BEAST_IMAGE_MAX_CHARS = 450000;

function beastImageList(it) {
  var out = [];
  function add(src) {
    src = String(src == null ? "" : src).trim();
    if (!src) return;
    if (/^data:/i.test(src) && !/^data:image\//i.test(src)) return;
    if (/^\s*(javascript|vbscript):/i.test(src)) return;
    if (out.indexOf(src) < 0) out.push(src);
  }
  if (it) {
    if (Array.isArray(it.images)) it.images.forEach(add);
    else if (typeof it.images === "string") add(it.images);
    if (typeof it.image === "string") add(it.image);
  }
  return out;
}

function beastGalleryHtml(it) {
  var images = beastImageList(it);
  if (!images.length) return "";
  return (
    '<div class="beast-gallery' +
    (images.length === 1 ? " beast-gallery-single" : "") +
    '">' +
    images
      .map(function (src, i) {
        return (
          '<figure class="beast-gallery-item"><img loading="lazy" decoding="async" src="' +
          escapeHtml(src) +
          '" alt="' +
          escapeHtml(
            String((it && it.nameRu) || "Существо") +
              (i ? " — изображение " + (i + 1) : ""),
          ) +
          '"></figure>'
        );
      })
      .join("") +
    "</div>"
  );
}

function beastImagePreviewHtml(images) {
  if (!images || !images.length)
    return '<div class="beast-image-empty">Изображения пока не добавлены.</div>';
  return images
    .map(function (src, i) {
      return (
        '<figure class="beast-image-item" data-beast-image-item>' +
        '<img data-beast-image src="' +
        escapeHtml(src) +
        '" alt="Изображение ' +
        (i + 1) +
        '" loading="lazy" decoding="async">' +
        (i === 0 ? '<span class="beast-image-cover">обложка</span>' : "") +
        '<button type="button" class="beast-image-remove" data-beast-image-remove aria-label="Удалить изображение" title="Удалить изображение">×</button>' +
        "</figure>"
      );
    })
    .join("");
}

function beastFormImages(form) {
  if (!form || !form.querySelectorAll) return [];
  var out = [];
  Array.prototype.forEach.call(
    form.querySelectorAll("img[data-beast-image]"),
    function (img) {
      var src = img.getAttribute ? img.getAttribute("src") : img.src;
      src = String(src || "").trim();
      if (src && out.indexOf(src) < 0) out.push(src);
    },
  );
  return out;
}

function beastSetImageStatus(msg, isError) {
  var el = document.getElementById("beastImageStatus");
  if (!el) return;
  if (!msg) {
    el.textContent = "";
    el.hidden = true;
    if (el.classList) el.classList.remove("error");
    return;
  }
  el.textContent = msg;
  el.hidden = false;
  if (el.classList) {
    if (isError) el.classList.add("error");
    else el.classList.remove("error");
  }
}

function beastImageFileToDataUrl(file, cb) {
  var isImageType = /^image\//i.test((file && file.type) || "");
  var isImageName = /\.(png|jpe?g|webp|gif|bmp|avif|svg)$/i.test(
    (file && file.name) || "",
  );
  if (!file || (!isImageType && !isImageName)) {
    cb("type");
    return;
  }
  var reader = new FileReader();
  reader.onload = function () {
    cb(null, String(reader.result || ""));
  };
  reader.onerror = function () {
    cb("read");
  };
  reader.readAsDataURL(file);
}

function beastPrepareImageFile(file, cb) {
  beastImageFileToDataUrl(file, function (err, raw) {
    if (err) {
      cb(err);
      return;
    }
    var img = new Image();
    img.onload = function () {
      try {
        var w = img.naturalWidth || img.width || 0;
        var h = img.naturalHeight || img.height || 0;
        if (!w || !h) {
          cb(null, raw);
          return;
        }
        var scale = Math.min(1, BEAST_IMAGE_MAX_SIDE / Math.max(w, h));
        var tw = Math.max(1, Math.round(w * scale));
        var th = Math.max(1, Math.round(h * scale));
        var canvas = document.createElement("canvas");
        canvas.width = tw;
        canvas.height = th;
        var ctx = canvas.getContext && canvas.getContext("2d");
        if (!ctx) {
          cb(null, raw);
          return;
        }
        ctx.drawImage(img, 0, 0, tw, th);
        var mime = "image/webp";
        var out = canvas.toDataURL(mime, 0.82);
        if (out.indexOf("data:image/webp") !== 0) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, tw, th);
          ctx.drawImage(img, 0, 0, tw, th);
          mime = "image/jpeg";
          out = canvas.toDataURL(mime, 0.82);
        }
        for (var q = 0.7; out.length > BEAST_IMAGE_MAX_CHARS && q >= 0.34; q -= 0.12) {
          out = canvas.toDataURL(mime, q);
        }
        if (out.length > BEAST_IMAGE_MAX_CHARS) {
          cb("size");
          return;
        }
        cb(null, out);
      } catch (e) {
        cb("decode");
      }
    };
    img.onerror = function () {
      cb("decode");
    };
    img.src = raw;
  });
}

function beastAddImageFiles(input, files) {
  var form =
    (input && (input.form || (input.closest && input.closest("form")))) ||
    document.getElementById("beastForm");
  var previews = document.getElementById("beastImagePreviews");
  if (!form || !previews) return;
  var list = Array.prototype.slice.call(files || []);
  if (!list.length) return;
  var current = beastFormImages(form);
  var room = BEAST_MAX_IMAGES - current.length;
  if (room <= 0) {
    beastSetImageStatus(
      "Достигнут лимит: не более " + BEAST_MAX_IMAGES + " изображений.",
      true,
    );
    if (input) input.value = "";
    return;
  }
  var limitSkipped = Math.max(0, list.length - room);
  list = list.slice(0, room);
  if (input) {
    input.value = "";
    input.disabled = true;
  }
  beastSetImageStatus("Обработка изображений…", false);
  var added = [];
  var failed = 0;
  var index = 0;
  function finish() {
    if (added.length) {
      var merged = [];
      current.concat(added).forEach(function (src) {
        if (src && merged.indexOf(src) < 0) merged.push(src);
      });
      previews.innerHTML = beastImagePreviewHtml(merged);
    }
    if (input) input.disabled = false;
    if (failed) {
      beastSetImageStatus(
        "Не удалось добавить изображений: " +
          failed +
          ". Нужны файлы PNG, JPG, WebP, GIF или BMP.",
        true,
      );
    } else if (limitSkipped) {
      beastSetImageStatus(
        "Добавлено " +
          added.length +
          "; можно хранить не более " +
          BEAST_MAX_IMAGES +
          " изображений.",
        false,
      );
    } else {
      beastSetImageStatus("", false);
    }
  }
  function next() {
    if (index >= list.length) {
      finish();
      return;
    }
    var file = list[index++];
    beastPrepareImageFile(file, function (err, dataUrl) {
      if (!err && dataUrl) added.push(dataUrl);
      else failed++;
      next();
    });
  }
  next();
}

function renderBeastForm(raw) {
  var isEdit = !!(raw && raw.slug);
  var it = raw || {};
  var items = beastItems();
  var typeRefs = beastFormRefs("creatureType");
  var terrainRefs = beastFormRefs("terrain");
  var climateRefs = beastFormRefs("climate");
  var sizeRefs = beastFormRefs("size");
  var numeric = function (label, name, value) {
    return beastFormInput(label, name, value, { type: "number", step: "any" });
  };
  var altNames = (it.names || [])
    .filter(function (n) {
      return n && n !== it.nameRu;
    })
    .join(", ");

  var h = '<div class="content beast-card beast-form-card">';
  h +=
    '<span class="back-link beast-cancel">← ' +
    (isEdit ? "к существу" : "к списку") +
    "</span>";
  h +=
    "<h2>" +
    (isEdit ? "Редактирование существа" : "Новое существо") +
    '<span class="kind-badge">HB</span></h2>';
  h +=
    '<div class="beast-form-note">Источник указывается автоматически: <b>' +
    escapeHtml(BEAST_HB_BOOK) +
    "</b>. Название приключения попадёт в карточку и список существ.</div>";
  h += '<form id="beastForm" class="beast-form">';
  h +=
    '<input type="hidden" name="slug" value="' +
    escapeHtml(it.slug || "") +
    '">';
  h +=
    '<div id="beastFormError" class="beast-form-error" hidden></div>';
  h +=
    beastFormDatalist("beastTypeOpts", typeRefs) +
    beastFormDatalist("beastTerrainOpts", terrainRefs) +
    beastFormDatalist("beastClimateOpts", climateRefs);

  h +=
    '<details class="beast-form-sec" open><summary>Основное</summary><div class="beast-form-grid">' +
    beastFormInput("Название", "nameRu", it.nameRu, {
      required: true,
      placeholder: "Например, Пепельный страж",
    }) +
    beastFormInput("Английское название", "nameEn", it.nameEn, {
      placeholder: "Ash Warden",
    }) +
    beastFormInput("Название приключения", "adventure", it.adventure, {
      required: true,
      wide: true,
      placeholder: "Например, «Проклятие Алого Трона»",
    }) +
    beastFormInput("КО", "cr", it.cr, {
      placeholder: "5 или 1/2",
      hint: "число или дробь",
    }) +
    '<div class="beast-field"><span class="beast-field-label">Особый статус</span>' +
    '<label class="beast-check"><input type="checkbox" name="isUnique"' +
    (it.isUnique ? " checked" : "") +
    "><span>Уникальное существо</span></label></div>" +
    beastFormInput("Другие наименования", "altNames", altNames, {
      wide: true,
      placeholder: "через запятую",
    }) +
    beastFormTextarea("Краткое описание", "description", it.description, {
      rows: 2,
      placeholder: "Одно-два предложения для карточки",
    }) +
    "</div></details>";

  h +=
    '<details class="beast-form-sec" open><summary>Изображения</summary>' +
    '<div class="beast-image-controls">' +
    '<label class="beast-image-pick">' +
    '<input type="file" id="beastImageInput" accept="image/*" multiple>' +
    "<span>＋ Добавить изображения</span>" +
    "</label>" +
    '<span class="beast-image-hint">До ' +
    BEAST_MAX_IMAGES +
    ' штук; первое станет обложкой. Большие файлы уменьшаются автоматически.</span>' +
    "</div>" +
    '<div id="beastImageStatus" class="beast-image-status" hidden></div>' +
    '<div id="beastImagePreviews" class="beast-image-grid">' +
    beastImagePreviewHtml(beastImageList(it)) +
    "</div></details>";

  h +=
    '<details class="beast-form-sec" open><summary>Классификация</summary><div class="beast-form-grid">' +
    beastFormTextarea(
      "Тип и мировоззрение строкой",
      "fullCreatureType",
      it.fullCreatureType,
      {
        rows: 2,
        placeholder: "Нейтральный злой небольшой гуманоид (гоблиноид)",
      },
    ) +
    beastFormInput(
      "Тип существа",
      "creatureType",
      it.creatureType ? it.creatureType.name : "",
      { list: "beastTypeOpts", placeholder: "Гуманоид" },
    ) +
    beastFormSelect(
      "Размер",
      "size",
      sizeRefs,
      it.size ? it.size.alias : "",
      "— не указан —",
    ) +
    beastFormInput(
      "Местность",
      "terrain",
      it.terrain ? it.terrain.name : "",
      { list: "beastTerrainOpts", placeholder: "Лес/джунгли" },
    ) +
    beastFormInput(
      "Климат",
      "climate",
      it.climate ? it.climate.name : "",
      { list: "beastClimateOpts", placeholder: "Умеренный" },
    ) +
    beastFormRolesHtml(items, it.roles) +
    "</div></details>";

  h +=
    '<details class="beast-form-sec"><summary>Защита</summary><div class="beast-form-grid">' +
    beastFormInput("КБ строкой", "acString", it.acString, {
      wide: true,
      placeholder:
        "18, касание 12, врасплох 16 (+2 Лвк, +6 естественная броня) — можно оставить пустым",
    }) +
    numeric("Естественная броня", "acNatural", it.acNatural) +
    numeric("Броня", "acArmor", it.acArmor) +
    numeric("Щит", "acShield", it.acShield) +
    numeric("ПЗ", "hitPoints", it.hitPoints) +
    beastFormInput("Кости хитов", "hitPointsDescription", it.hitPointsDescription, {
      placeholder: "1d8+2",
    }) +
    numeric("Стойкость", "fortitude", it.fortitude) +
    numeric("Реакция", "reflex", it.reflex) +
    numeric("Воля", "will", it.will) +
    beastFormInput("Защитные способности", "defensiveAbilities", it.defensiveAbilities, {
      wide: true,
    }) +
    beastFormInput("СУ", "damageResist", it.damageResist, { wide: true }) +
    beastFormInput("Невосприимчивость", "immune", it.immune, { wide: true }) +
    beastFormInput("Устойчивость", "resist", it.resist, { wide: true }) +
    numeric("УкМ", "spellResist", it.spellResist) +
    beastFormInput("Слабые стороны", "weaknesses", it.weaknesses, { wide: true }) +
    "</div></details>";

  h +=
    '<details class="beast-form-sec"><summary>Атака и восприятие</summary><div class="beast-form-grid">' +
    numeric("Инициатива", "initiative", it.initiative) +
    numeric("Внимание", "perception", it.perception) +
    beastFormInput("Восприятие", "senses", it.senses, {
      wide: true,
      placeholder: "ночное зрение 60 футов",
    }) +
    beastFormInput("Аура", "aura", it.aura, { wide: true }) +
    beastFormInput("Скорость", "speed", it.speed, {
      wide: true,
      placeholder: "30 футов",
    }) +
    beastFormInput("В ближнем бою", "meleeAttacks", it.meleeAttacks, {
      wide: true,
      placeholder: "короткий меч +2 (1d4/19-20)",
    }) +
    beastFormInput("Дистанционная", "rangedAttacks", it.rangedAttacks, {
      wide: true,
    }) +
    numeric("Пространство, футов", "space", it.space) +
    numeric("Досягаемость, футов", "reach", it.reach) +
    beastFormInput("Особые атаки", "specialAttacks", it.specialAttacks, {
      wide: true,
    }) +
    numeric("БМА", "baseAttack", it.baseAttack) +
    numeric("МБМ", "combatManeuverBonus", it.combatManeuverBonus) +
    numeric("ЗБМ", "combatManeuverDefense", it.combatManeuverDefense) +
    beastFormTextarea("Особые способности / заклинания", "spellLikeAbilities", it.spellLikeAbilities, {
      rows: 2,
    }) +
    "</div></details>";

  h +=
    '<details class="beast-form-sec"><summary>Параметры и навыки</summary><div class="beast-form-grid">' +
    numeric("Сил", "strength", it.strength) +
    numeric("Лвк", "dexterity", it.dexterity) +
    numeric("Вын", "constitution", it.constitution) +
    numeric("Инт", "intelligence", it.intelligence) +
    numeric("Мдр", "wisdom", it.wisdom) +
    numeric("Хар", "charisma", it.charisma) +
    beastFormInput("Черты", "feats", it.feats, { wide: true }) +
    beastFormInput("Навыки", "skills", it.skills, { wide: true }) +
    beastFormInput("Языки", "languages", it.languages, { wide: true }) +
    beastFormInput("ОС", "specialQualities", it.specialQualities, { wide: true }) +
    beastFormTextarea("Особые способности", "specialAbilities", it.specialAbilities, {
      rows: 3,
    }) +
    beastFormInput("Перед боем", "beforeCombat", it.beforeCombat, { wide: true }) +
    beastFormInput("В бою", "duringCombat", it.duringCombat, { wide: true }) +
    beastFormInput("Боевой дух", "morale", it.morale, { wide: true }) +
    beastFormTextarea("Базовые параметры", "baseParameters", it.baseParameters, {
      rows: 2,
    }) +
    "</div></details>";

  h +=
    '<details class="beast-form-sec" open><summary>Экология и описание</summary><div class="beast-form-grid">' +
    beastFormInput("Среда обитания", "environment", it.environment, {
      wide: true,
      placeholder: "умеренные леса и равнины",
    }) +
    beastFormInput("Численность", "organization", it.organization, {
      wide: true,
    }) +
    beastFormInput("Сокровища", "treasure", it.treasure, { wide: true }) +
    beastFormTextarea("Полное описание", "fullDescription", it.fullDescription, {
      rows: 6,
      placeholder: "Абзацы текста; строка «## Заголовок» станет подзаголовком",
    }) +
    "</div></details>";

  h +=
    '<div class="beast-form-actions">' +
    '<button type="submit" class="beast-btn primary">' +
    (isEdit ? "Сохранить" : "Создать существо") +
    "</button>" +
    '<button type="button" class="beast-btn beast-cancel">Отмена</button>' +
    (isEdit
      ? '<button type="button" class="beast-btn" id="beastExport">Скачать .js</button>' +
        (beastCustomRaw(it.slug)
          ? '<button type="button" class="beast-btn danger" id="beastDelete">' +
            (beastHasShared(it.slug) ? "Сбросить изменения" : "Удалить") +
            "</button>"
          : "")
      : "") +
    "</div>";
  h +=
    '<p class="beast-note beast-form-hint">Существо сохраняется в этом браузере. Чтобы поделиться им со всеми, скачайте .js и добавьте файл в <code>viewer/data/bestiary/</code> — при пересборке запись с источником ' +
    escapeHtml(BEAST_HB_BOOK) +
    " сохранится в общем бестиарии.</p>";
  h += "</form></div>";
  return h;
}

function beastParseCr(raw) {
  var s = String(raw || "").trim().toLowerCase().replace(",", ".");
  if (!s) return undefined;
  var m = /^(\d+)\s*\/\s*(\d+)$/.exec(s);
  if (m) {
    var den = Number(m[2]);
    if (!den) return NaN;
    return Number(m[1]) / den;
  }
  var n = Number(s);
  return isFinite(n) ? n : NaN;
}

function beastFormVal(form, name) {
  var el = form.elements[name];
  if (!el || el.value === undefined) return "";
  return String(el.value).trim();
}

function beastFormNum(form, name, label, errors) {
  var raw = beastFormVal(form, name).replace(",", ".");
  if (!raw) return undefined;
  var n = Number(raw);
  if (!isFinite(n)) {
    errors.push(label);
    return undefined;
  }
  return n;
}

function beastRefFromInput(raw, refs) {
  var s = String(raw || "").trim();
  if (!s) return undefined;
  var low = s.toLowerCase();
  for (var i = 0; i < refs.length; i++) {
    if (refs[i].name.toLowerCase() === low || refs[i].alias.toLowerCase() === low)
      return { alias: refs[i].alias, name: refs[i].name };
  }
  var alias = beastSlugBase(s) || "custom";
  return { alias: alias, name: s };
}

var BEAST_FORM_NUMERIC = [
  ["acNatural", "Естественная броня"],
  ["acArmor", "Броня"],
  ["acShield", "Щит"],
  ["hitPoints", "ПЗ"],
  ["fortitude", "Стойкость"],
  ["reflex", "Реакция"],
  ["will", "Воля"],
  ["spellResist", "УкМ"],
  ["initiative", "Инициатива"],
  ["perception", "Внимание"],
  ["space", "Пространство"],
  ["reach", "Досягаемость"],
  ["baseAttack", "БМА"],
  ["combatManeuverBonus", "МБМ"],
  ["combatManeuverDefense", "ЗБМ"],
  ["strength", "Сил"],
  ["dexterity", "Лвк"],
  ["constitution", "Вын"],
  ["intelligence", "Инт"],
  ["wisdom", "Мдр"],
  ["charisma", "Хар"],
];

var BEAST_FORM_TEXT = [
  "description",
  "fullCreatureType",
  "acString",
  "hitPointsDescription",
  "defensiveAbilities",
  "damageResist",
  "immune",
  "resist",
  "weaknesses",
  "senses",
  "aura",
  "speed",
  "meleeAttacks",
  "rangedAttacks",
  "specialAttacks",
  "spellLikeAbilities",
  "feats",
  "skills",
  "languages",
  "specialQualities",
  "specialAbilities",
  "beforeCombat",
  "duringCombat",
  "morale",
  "baseParameters",
  "fullDescription",
  "environment",
  "organization",
  "treasure",
];

function beastReadForm(form, existingSlug, errors, base) {
  var nameRu = beastFormVal(form, "nameRu");
  var nameEn = beastFormVal(form, "nameEn");
  var adventure = beastFormVal(form, "adventure");
  if (!nameRu) errors.push("название");
  if (!adventure) errors.push("название приключения");

  var cr = beastParseCr(beastFormVal(form, "cr"));
  if (cr !== undefined && !isFinite(cr)) errors.push("КО");

  // При редактировании общего HB-существа сохраняем поля,
  // которых нет в форме (например, связи категории)
  var entry = {};
  if (base) {
    Object.keys(base).forEach(function (k) {
      if (k.charAt(0) !== "_" && k !== "lead") entry[k] = base[k];
    });
  }
  entry.slug = existingSlug || beastNewSlug(nameRu, nameEn);
  entry.kind = "beast";
  entry.nameRu = nameRu;
  entry.book = BEAST_HB_BOOK;
  entry.bookAlias = BEAST_HB_ALIAS;
  entry.bookAbbreviation = BEAST_HB_ABBR;
  entry.adventure = adventure;
  if (nameEn) entry.nameEn = nameEn;
  else delete entry.nameEn;

  var names = [nameRu];
  beastFormVal(form, "altNames")
    .split(",")
    .map(function (s) {
      return s.trim();
    })
    .filter(Boolean)
    .forEach(function (n) {
      if (names.indexOf(n) < 0) names.push(n);
    });
  entry.names = names;

  if (cr !== undefined && isFinite(cr))
    entry.cr = Math.round(cr * 1000) / 1000;
  else delete entry.cr;
  if (form.elements.isUnique && form.elements.isUnique.checked)
    entry.isUnique = true;
  else delete entry.isUnique;

  var typeRef = beastRefFromInput(
    beastFormVal(form, "creatureType"),
    beastFormRefs("creatureType"),
  );
  if (typeRef) entry.creatureType = typeRef;
  else delete entry.creatureType;
  var terrainRef = beastRefFromInput(
    beastFormVal(form, "terrain"),
    beastFormRefs("terrain"),
  );
  if (terrainRef) entry.terrain = terrainRef;
  else delete entry.terrain;
  var climateRef = beastRefFromInput(
    beastFormVal(form, "climate"),
    beastFormRefs("climate"),
  );
  if (climateRef) entry.climate = climateRef;
  else delete entry.climate;
  var sizeAlias = beastFormVal(form, "size");
  if (sizeAlias) {
    var sizeRef = beastFormRefs("size").filter(function (r) {
      return r.alias === sizeAlias;
    })[0];
    if (sizeRef) entry.size = { alias: sizeRef.alias, name: sizeRef.name };
    else delete entry.size;
  } else delete entry.size;

  var chosenRoles = {};
  Array.prototype.forEach.call(
    form.querySelectorAll('input[name="roles"]:checked'),
    function (el) {
      chosenRoles[el.value] = 1;
    },
  );
  var roleRefs = {};
  beastItems().forEach(function (it) {
    (it.roles || []).forEach(function (r) {
      if (r && r.alias && !roleRefs[r.alias])
        roleRefs[r.alias] = { alias: r.alias, name: r.name || r.alias };
    });
  });
  var roles = Object.keys(chosenRoles)
    .map(function (a) {
      return roleRefs[a];
    })
    .filter(Boolean);
  if (roles.length) entry.roles = roles;
  else delete entry.roles;

  BEAST_FORM_NUMERIC.forEach(function (pair) {
    var n = beastFormNum(form, pair[0], pair[1], errors);
    if (n !== undefined) entry[pair[0]] = n;
    else delete entry[pair[0]];
  });
  BEAST_FORM_TEXT.forEach(function (name) {
    var v = beastFormVal(form, name);
    if (v) entry[name] = v;
    else delete entry[name];
  });
  if (form && form.querySelectorAll) {
    delete entry.image;
    var images = beastFormImages(form);
    if (images.length) entry.images = images;
    else delete entry.images;
  }
  return entry;
}

function beastFormShowError(msg) {
  var el = document.getElementById("beastFormError");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  if (el.scrollIntoView) el.scrollIntoView({ block: "center", behavior: "smooth" });
}

function beastExportJs(slug) {
  var raw = beastCustomRaw(slug);
  if (!raw) {
    raw = window.PF1_ITEMS.filter(function (x) {
      return x._cat === "bestiary" && x.slug === slug && !x._partial;
    })[0];
  }
  if (!raw) raw = beastSharedBase[slug];
  if (!raw) return;
  var entry = beastNormalizeCustom(raw);
  var nm = String(entry.nameRu || "Существо").replace(/\s+/g, " ");
  var src =
    "// " +
    nm +
    (entry.nameEn ? " (" + String(entry.nameEn).replace(/\s+/g, " ") + ")" : "") +
    " — bestiary\n" +
    'addEntry("bestiary", ' +
    JSON.stringify(entry, null, 2) +
    ");\n";
  try {
    var blob = new Blob([src], { type: "text/javascript;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = entry.slug + ".js";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  } catch (e) {
    console.error("Не удалось скачать файл существа", e);
  }
}

detailEl.addEventListener("change", function (e) {
  if (!e.target || e.target.id !== "beastImageInput") return;
  beastAddImageFiles(e.target, e.target.files);
});

detailEl.addEventListener("submit", function (e) {
  if (!e.target || e.target.id !== "beastForm") return;
  e.preventDefault();
  var form = e.target;
  var existingSlug = beastFormVal(form, "slug");
  var errors = [];
  var original = beastCustomRaw(existingSlug);
  if (!original && existingSlug) {
    original = window.PF1_ITEMS.filter(function (x) {
      return x._cat === "bestiary" && x.slug === existingSlug;
    })[0];
  }
  var entry = beastReadForm(form, existingSlug, errors, original);
  if (errors.length) {
    beastFormShowError("Проверьте поля: " + errors.join(", ") + ".");
    return;
  }
  var list = beastCustomRead();
  var idx = -1;
  for (var i = 0; i < list.length; i++) {
    if (list[i].slug === entry.slug) {
      idx = i;
      break;
    }
  }
  if (idx >= 0) list[idx] = entry;
  else list.push(entry);
  if (!beastCustomWrite(list)) {
    beastFormShowError(
      "Не удалось сохранить существо: в браузере не хватает места. Уменьшите количество или размер изображений.",
    );
    return;
  }
  beastAttachCustom();
  state.cat = "bestiary";
  state.view = "community";
  state.slug = entry.slug;
  state.arch = "none";
  updateHash();
});

detailEl.addEventListener("click", function (e) {
  if (e.target.closest("[data-beast-image-remove]")) {
    var imgForm = e.target.closest("form");
    var previewBox = e.target.closest("#beastImagePreviews");
    var imgItem = e.target.closest("[data-beast-image-item]");
    if (imgItem && imgItem.parentNode) imgItem.parentNode.removeChild(imgItem);
    if (imgForm && previewBox)
      previewBox.innerHTML = beastImagePreviewHtml(beastFormImages(imgForm));
    beastSetImageStatus("", false);
    return;
  }
  if (e.target.closest(".beast-cancel")) {
    if (state.cat === "bestiary") state.view = "community";
    if (state.cat === "bestiary" && state.arch === "edit" && state.slug) {
      state.arch = "none";
    } else {
      state.slug = null;
      state.arch = "none";
    }
    updateHash();
    return;
  }
  if (e.target.closest("#beastEdit")) {
    if (state.slug) {
      state.view = "community";
      state.arch = "edit";
      updateHash();
    }
    return;
  }
  if (e.target.closest("#beastExport")) {
    beastExportJs(state.slug);
    return;
  }
  if (e.target.closest("#beastDelete")) {
    if (!state.slug) return;
    var shared = beastHasShared(state.slug);
    if (
      !window.confirm(
        shared
          ? "Сбросить локальные изменения и вернуть версию сообщества?"
          : "Удалить это существо из своих?",
      )
    )
      return;
    var list = beastCustomRead().filter(function (x) {
      return x.slug !== state.slug;
    });
    beastCustomWrite(list);
    beastAttachCustom();
    state.view = "community";
    state.slug = null;
    state.arch = "none";
    updateHash();
    return;
  }
});
