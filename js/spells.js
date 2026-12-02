"use strict";

// ── Заклинания ─────────────────────────────────────────────
// Данные — единый массив window.SP (data/spells/spells.js):
// {a: slug, n: название, e: англ., s: школа, d: длительность,
//  q: описание, c: {класс: круг}}

// Ключи, которых нет в списках классов/престижей/NPC: архетипы,
// призванные существа, мифические пути, домашние классы
var SPELL_CLASS_NAMES = {
  cruoromancer: "Круоромант",
  eldritchScoundrel: "Таинственный плут",
  hexcrafter: "Хекскрафтер",
  hagOfGyronna: "Ведьма Гиронны",
  greenrager: "Зелёный берсерк",
  keenEyedAdventurer: "Зоркий искатель приключений",
  prophetOfPestilence: "Пророк мора",
  vampireHunter: "Охотник на вампиров",
  dirgeBard: "Бард реквием",
  reanimator: "Реаниматор",
  feyspeaker: "Говорящий с феями",
  omdura: "Омдура",
  lich: "Лич",
  demon: "Демон",
  azata: "Азата",
  aeon: "Эон",
  angel: "Ангел",
  goldDragon: "Золотой дракон",
  corruptedGoldDragon: "Осквернённый золотой дракон",
  trickster: "Трикстер",
  magicDeceiver: "Обманщик магии",
  ember: "Эмбер",
  flameDancer: "Огненный танцор",
  beastTamer: "Укротитель зверей",
  natureMage: "Маг природы",
  flamewarden: "Хранитель пламени",
  spiritWarden: "Духовный страж",
};
// Ключи основных классов — для ссылок на карточку класса
var SPELL_MAIN_CLASSES = {
  alchemist: 1, antipaladin: 1, arcanist: 1, bard: 1, bloodrager: 1,
  cleric: 1, druid: 1, hunter: 1, inquisitor: 1, investigator: 1,
  magus: 1, medium: 1, mesmerist: 1, occultist: 1, oracle: 1,
  paladin: 1, psychic: 1, ranger: 1, shaman: 1, skald: 1,
  sorcerer: 1, spiritualist: 1, summoner: 1, warpriest: 1, witch: 1,
  wizard: 1, unchainedSummoner: 1, adept: 1,
};

var spellFilters = { q: "", school: "", lvl: "", cls: "" };

// Школы встречаются в единственном и множественном числе
// («Некромантия»/«Некромантии») — приводим к одной группе
function spellSchoolKey(s) {
  var k = normalizeText(s).replace(/(ии|ия|ие|я|а)$/, "");
  // «Превращения» и «Трансмутация» — одна школа
  return k === "трансмутац" ? "превращен" : k;
}
// Отображаемое название школы: предпочитаем форму единственного числа
function spellSchools() {
  var groups = {};
  window.SP.forEach(function (s) {
    var k = spellSchoolKey(s.s);
    (groups[k] = groups[k] || []).push(s.s);
  });
  return Object.keys(groups)
    .map(function (k) {
      var pick =
        groups[k].filter(function (x) {
          return /ие$/.test(x) || (/я$/.test(x) && !/ии$/.test(x));
        })[0] || groups[k][0];
      return pick;
    })
    .sort(function (a, b) {
      return a.localeCompare(b, "ru");
    });
}

function spellClassName(key) {
  if (SPELL_CLASS_NAMES[key]) return SPELL_CLASS_NAMES[key];
  var it = window.PF1_ITEMS.filter(function (x) {
    return (
      x.slug === key &&
      (x._cat === "classes" || x._cat === "prestige" || x._cat === "npc")
    );
  })[0];
  return it ? it.nameRu : key;
}

// Все классы, встречающиеся в заклинаниях: [{key, name}] по алфавиту
function spellClasses() {
  var keys = {};
  window.SP.forEach(function (s) {
    Object.keys(s.c || {}).forEach(function (k) {
      keys[k] = 1;
    });
  });
  return Object.keys(keys)
    .map(function (k) {
      return { key: k, name: spellClassName(k) };
    })
    .sort(function (a, b) {
      return a.name.localeCompare(b.name, "ru");
    });
}

// Минимальный круг среди классов — для бейджа в списке
function spellMinLevel(s) {
  var min = null;
  Object.keys(s.c || {}).forEach(function (k) {
    if (min === null || s.c[k] < min) min = s.c[k];
  });
  return min;
}

function filteredSpells() {
  var f = spellFilters;
  var q = f.q.trim().toLowerCase();
  return window.SP.filter(function (s) {
    if (
      q &&
      s.n.toLowerCase().indexOf(q) < 0 &&
      s.e.toLowerCase().indexOf(q) < 0
    )
      return false;
    if (f.school && spellSchoolKey(s.s) !== spellSchoolKey(f.school))
      return false;
    if (f.lvl !== "") {
      var hit = false;
      Object.keys(s.c || {}).forEach(function (k) {
        if (String(s.c[k]) === f.lvl) hit = true;
      });
      if (!hit) return false;
    }
    if (f.cls && !(f.cls in (s.c || {}))) return false;
    return true;
  }).sort(function (a, b) {
    return a.n.localeCompare(b.n, "ru");
  });
}

function spellResultsHtml() {
  var items = filteredSpells();
  var html = items
    .map(function (s) {
      var lvl = spellMinLevel(s);
      return (
        '<div class="item' +
        (s.a === state.slug ? " active" : "") +
        '" data-slug="' +
        escapeHtml(s.a) +
        '" data-cat="spells">' +
        "<span>" +
        escapeHtml(s.n) +
        (lvl !== null
          ? ' <span class="spell-lvl">' + lvl + " круг</span>"
          : "") +
        '</span><span class="en">' +
        escapeHtml(s.e) +
        "</span></div>"
      );
    })
    .join("");
  return (
    '<div class="spell-count">Найдено: ' + items.length + "</div>" +
    (html ||
      '<div class="empty" style="padding:20px">Ничего не найдено</div>')
  );
}

function updateSpellResults() {
  var el = document.getElementById("spellResults");
  if (el) el.innerHTML = spellResultsHtml();
}

function renderSpellList() {
  if (!window.SP) {
    listEl.innerHTML =
      '<div class="empty" style="padding:20px">Загрузка данных…</div>';
    return;
  }
  var f = spellFilters;
  // Русские имена классов берём из списков классов — грузим их,
  // пока показываем список с ключами, затем перерисуем
  var nameCats = ["classes", "prestige", "npc"];
  if (nameCats.some(function (c) { return !loadedCats[c]; })) {
    nameCats.forEach(function (c) {
      ensureList(c, function () {
        if (state.cat === "spells") renderList();
      });
    });
  }
  var schoolOpts = spellSchools()
    .map(function (s) {
      return (
        '<option value="' +
        escapeHtml(s) +
        '"' +
        (spellSchoolKey(s) === spellSchoolKey(f.school) ? " selected" : "") +
        ">" +
        escapeHtml(s) +
        "</option>"
      );
    })
    .join("");
  var lvlOpts = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    .map(function (n) {
      return (
        '<option value="' + n + '"' + (String(f.lvl) === String(n) ? " selected" : "") + ">" +
        n + " круг</option>"
      );
    })
    .join("");
  var clsOpts = spellClasses()
    .map(function (c) {
      return (
        '<option value="' +
        escapeHtml(c.key) +
        '"' +
        (f.cls === c.key ? " selected" : "") +
        ">" +
        escapeHtml(c.name) +
        "</option>"
      );
    })
    .join("");

  listEl.innerHTML =
    '<div class="spell-filters">' +
    '<input id="spellQ" type="search" placeholder="Название заклинания…" value="' +
    escapeHtml(f.q) +
    '">' +
    '<select id="spellSchool"><option value="">Любая школа</option>' +
    schoolOpts +
    "</select>" +
    '<select id="spellLvl"><option value="">Любой круг</option>' +
    lvlOpts +
    "</select>" +
    '<select id="spellCls"><option value="">Любой класс</option>' +
    clsOpts +
    "</select>" +
    '<button id="spellReset">сброс</button>' +
    "</div>" +
    '<div id="spellResults">' +
    spellResultsHtml() +
    "</div>";
}

// Фильтры перерисовывают только #spellResults — ввод и фокус не сбрасываются
listEl.addEventListener("input", function (e) {
  if (e.target.id !== "spellQ") return;
  spellFilters.q = e.target.value;
  updateSpellResults();
});
listEl.addEventListener("change", function (e) {
  var map = { spellSchool: "school", spellLvl: "lvl", spellCls: "cls" };
  if (!map[e.target.id]) return;
  spellFilters[map[e.target.id]] = e.target.value;
  updateSpellResults();
});
listEl.addEventListener("click", function (e) {
  if (e.target.id !== "spellReset") return;
  spellFilters = { q: "", school: "", lvl: "", cls: "" };
  renderList();
});

// ── Карточка заклинания ────────────────────────────────────
function spellClassChips(s) {
  return Object.keys(s.c || {})
    .sort(function (a, b) {
      return spellClassName(a).localeCompare(spellClassName(b), "ru");
    })
    .map(function (k) {
      var name = escapeHtml(spellClassName(k));
      // Основные классы — ссылки на карточку класса
      if (SPELL_MAIN_CLASSES[k])
        name = '<a href="#/classes/' + escapeHtml(k) + '">' + name + "</a>";
      return (
        '<span class="chip">' + name + " " + s.c[k] + " круг</span>"
      );
    })
    .join("");
}

function renderSpell(it) {
  var s = it._spell;
  var h = '<div class="content">';
  h += '<span class="back-link" id="backToList">← к списку</span>';
  h +=
    "<h2>" +
    escapeHtml(s.n) +
    '<span class="kind-badge">заклинание</span></h2>';
  h +=
    '<div class="en-name">' +
    escapeHtml(s.e) +
    (s.s ? " · " + escapeHtml(s.s) : "") +
    "</div>";
  h += '<dl class="meta">';
  if (s.s) h += metaRow("Школа", s.s);
  if (s.d) h += metaRow("Длительность", s.d);
  h += "</dl>";
  if (s.q) h += "<p>" + escapeHtml(s.q) + "</p>";
  if (s.c && Object.keys(s.c).length) {
    h +=
      "<h3>Классы и круги</h3>" +
      '<div class="chips">' +
      spellClassChips(s) +
      "</div>";
  }
  return h + "</div>";
}
