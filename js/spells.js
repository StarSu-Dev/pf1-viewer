"use strict";

// ── Заклинания ─────────────────────────────────────────────
// Данные — обычная категория пайплайна: viewer/data/spells/index.js
// (краткие записи) и viewer/data/spells/<slug>.js (полные карточки).

var spellFilters = { q: "", school: "", lvl: "", cls: "" };

function spellItems() {
  return window.PF1_ITEMS.filter(function (x) {
    return x._cat === "spells";
  });
}

function spellItemExists(cat, slug) {
  return window.PF1_ITEMS.some(function (x) {
    return x._cat === cat && x.slug === slug;
  });
}

// Минимальный круг среди классов — для бейджа в списке
function spellMinLevel(s) {
  var min = null;
  (s.classes || []).forEach(function (c) {
    if (min === null || c.level < min) min = c.level;
  });
  return min;
}

function spellSchools() {
  var seen = {};
  spellItems().forEach(function (s) {
    if (s.school) seen[s.school] = 1;
  });
  return Object.keys(seen).sort(function (a, b) {
    return a.localeCompare(b, "ru");
  });
}

// Все классы, встречающиеся в заклинаниях: [{alias, name}] по алфавиту
function spellClasses() {
  var map = {};
  spellItems().forEach(function (s) {
    (s.classes || []).forEach(function (c) {
      if (!map[c.alias] || !c.name) map[c.alias] = c.name || c.alias;
    });
  });
  return Object.keys(map)
    .map(function (k) {
      return { alias: k, name: map[k] };
    })
    .sort(function (a, b) {
      return a.name.localeCompare(b.name, "ru");
    });
}

function filteredSpells() {
  var f = spellFilters;
  var q = f.q.trim().toLowerCase();
  return spellItems()
    .filter(function (s) {
      if (
        q &&
        (s.nameRu || "").toLowerCase().indexOf(q) < 0 &&
        (s.nameEn || "").toLowerCase().indexOf(q) < 0
      )
        return false;
      if (f.school && s.school !== f.school) return false;
      if (f.lvl !== "") {
        var hit = (s.classes || []).some(function (c) {
          return String(c.level) === f.lvl;
        });
        if (!hit) return false;
      }
      if (
        f.cls &&
        !(s.classes || []).some(function (c) {
          return c.alias === f.cls;
        })
      )
        return false;
      return true;
    })
    .sort(function (a, b) {
      return (a.nameRu || "").localeCompare(b.nameRu || "", "ru");
    });
}

function spellResultsHtml() {
  var items = filteredSpells();
  var html = items
    .map(function (s) {
      var lvl = spellMinLevel(s);
      return (
        '<div class="item' +
        (s.slug === state.slug ? " active" : "") +
        '" data-slug="' +
        escapeHtml(s.slug) +
        '" data-cat="spells">' +
        "<span>" +
        escapeHtml(s.nameRu) +
        (lvl !== null
          ? ' <span class="spell-lvl">' + lvl + " круг</span>"
          : "") +
        '</span><span class="en">' +
        escapeHtml(s.nameEn || "") +
        "</span></div>"
      );
    })
    .join("");
  return (
    '<div class="spell-count">Найдено: ' +
    items.length +
    "</div>" +
    (html ||
      '<div class="empty" style="padding:20px">Ничего не найдено</div>')
  );
}

function updateSpellResults() {
  var el = document.getElementById("spellResults");
  if (el) el.innerHTML = spellResultsHtml();
}

function renderSpellList() {
  var f = spellFilters;
  var schoolOpts = spellSchools()
    .map(function (s) {
      return (
        '<option value="' +
        escapeHtml(s) +
        '"' +
        (s === f.school ? " selected" : "") +
        ">" +
        escapeHtml(s) +
        "</option>"
      );
    })
    .join("");
  var lvlOpts = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    .map(function (n) {
      return (
        '<option value="' +
        n +
        '"' +
        (String(f.lvl) === String(n) ? " selected" : "") +
        ">" +
        n +
        " круг</option>"
      );
    })
    .join("");
  var clsOpts = spellClasses()
    .map(function (c) {
      return (
        '<option value="' +
        escapeHtml(c.alias) +
        '"' +
        (f.cls === c.alias ? " selected" : "") +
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
function spellSchoolText(s) {
  var t = s.school || "";
  String(s.subSchool || "")
    .split(",")
    .map(function (x) {
      return x.trim();
    })
    .filter(Boolean)
    .forEach(function (x) {
      t += " (" + x + ")";
    });
  return t;
}

function spellSrText(sr) {
  if (sr === 0) return "Нет";
  if (sr === 1) return "Да";
  if (sr === 2) return "Да (безвредно)";
  return "";
}

function spellMetaRow(label, valueHtml) {
  if (!valueHtml) return "";
  return "<dt>" + escapeHtml(label) + "</dt><dd>" + valueHtml + "</dd>";
}

// Ссылки из описания: [[href|подпись]]. Внутренние разделы — hash-ссылки,
// если запись уже загружена в справочник, остальное — текст.
function spellLinkHtml(href, label) {
  if (href.charAt(0) === "/") {
    if (/^\/ability\//.test(href)) return escapeHtml(label);
    var m;
    var slug;
    var target = null;
    if ((m = /^\/spell\/([^/?#]+)/.exec(href))) {
      slug = decodeURIComponent(m[1]);
      if (spellItemExists("spells", slug)) target = "#/spells/" + slug;
    } else if ((m = /^\/bestiary\/beast\/([^/?#]+)/.exec(href))) {
      slug = decodeURIComponent(m[1]);
      if (spellItemExists("bestiary", slug)) target = "#/bestiary/" + slug;
    } else if ((m = /^\/class\/prestige\/([^/?#]+)/.exec(href))) {
      slug = decodeURIComponent(m[1]);
      if (spellItemExists("prestige", slug)) target = "#/prestige/" + slug;
    } else if ((m = /^\/class\/([^/?#]+)/.exec(href))) {
      slug = decodeURIComponent(m[1]);
      if (spellItemExists("classes", slug)) target = "#/classes/" + slug;
      else if (spellItemExists("prestige", slug)) target = "#/prestige/" + slug;
      else if (spellItemExists("npc", slug)) target = "#/npc/" + slug;
    } else if ((m = /^\/skill\/([^/?#]+)/.exec(href))) {
      slug = decodeURIComponent(m[1]);
      if (spellItemExists("skills", slug)) target = "#/skills/" + slug;
    } else if ((m = /^\/race\/([^/?#]+)/.exec(href))) {
      slug = decodeURIComponent(m[1]);
      if (spellItemExists("races", slug)) target = "#/races/" + slug;
    } else {
      slug = href.slice(1).split(/[/?#]/)[0];
      if (spellItemExists("rules", slug)) target = "#/rules/" + slug;
    }
    if (target)
      return (
        '<a class="spell-link" href="' +
        escapeHtml(target) +
        '">' +
        escapeHtml(label) +
        "</a>"
      );
    return escapeHtml(label);
  }
  return escapeHtml(label);
}

// ── Тип заклинания и подсветка эффектов ──────────────────
// Эвристика по тексту описания: нужно только для визуальных меток.
var SPELL_DEBUFF_RE =
  /штраф|дезориентир|ослеп|оглуш|ошеломл|парализ|замедл|испуган|потрясен|тошнот|истощ|утомл|оцепен|запутан|спутан|опутан|обездвиж|беспомощ|шатк|безум|проклят|окамен|отравлен|понижен|отрицательн[а-я]*\s+уров|сбит[а-я]*\s+с\s+ног|паник|не\s+может\s+(?:действовать|двигаться|творить|говорить)|теряет\s+(?:сознан|действ)|находится\s+в\s+ступоре|в\s+ступоре|слабост|замешательств|потерян/i;

// Признак того, что «+N» относится к формуле урона, а не к бонусу
function spellDamageWindow(str, at) {
  var win = str.slice(Math.max(0, at - 90), at).toLowerCase();
  var cut = Math.max(
    win.lastIndexOf("."),
    win.lastIndexOf(";"),
    win.lastIndexOf("!"),
    win.lastIndexOf("?"),
    win.lastIndexOf("\n"),
  );
  if (cut >= 0) win = win.slice(cut + 1);
  return /(?:\d+\s*[dк]\s*\d+|\b\d+\s*(?:очк[а-я]*\s+)?урон[а-я]*)/.test(
    win,
  );
}

var SPELL_UNIT_END_RE =
  /(?:фут[а-я]*|дюйм[а-я]*|метр[а-я]*|мил[а-я]*|километр[а-я]*|раунд[а-я]*|минут[а-я]*|час[а-я]*|дн[а-я]*|день|недел[а-я]*|месяц[а-я]*|год[а-я]*|уз|уровн[а-я]*|круг[а-я]*|%)\s*$/i;

// Тире-разделитель («скорость - 15 футов») — не минус;
// но после «БМА», «штраф» и т.п. пробел после минуса допустим.
var SPELL_MOD_BEFORE_RE =
  /(?:бма|баб|бм|модификатор|штраф|бонус)\s*$/i;

function spellIsSeparatorDash(raw, signAt, before) {
  if (!/\s/.test(raw.charAt(signAt + 1))) return false;
  return !SPELL_MOD_BEFORE_RE.test(before.trim());
}

function spellKind(it) {
  var raw = String(it.description || it.shortDescription || "")
    .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\*\*/g, "");
  var text = raw.toLowerCase();
  var sv = String(it.savingThrow || "").toLowerCase();
  var posMod = false;
  var negMod = false;
  var scan = /(^|[\s(,;:«"])[+−–—-]\s?([1-9]\d*)/g;
  var m;
  while ((m = scan.exec(raw))) {
    var sign = m[0].trim().charAt(0);
    var signAt = m.index + m[1].length;
    var prev = raw.slice(0, signAt).replace(/\s+$/, "");
    var prevChar = prev.charAt(prev.length - 1);
    if (/[а-яёa-z]/i.test(raw.charAt(signAt - 1))) continue;
    var before = raw.slice(Math.max(0, signAt - 25), signAt).toLowerCase();
    var after = raw
      .slice(m.index + m[0].length, m.index + m[0].length + 35)
      .toLowerCase();
    if (/[\d)/]/.test(prevChar)) continue;
    if (spellIsSeparatorDash(raw, signAt, before)) continue;
    if (spellDamageWindow(raw, signAt)) continue;
    if (/^\s*(?:\/|[dк]\d|(?:очк[а-я]*\s+)?урон)/.test(after)) continue;
    if (
      /[dк]\d+\s*$/.test(before) ||
      /(?:урона|урон)\s*$/.test(before.trim()) ||
      SPELL_UNIT_END_RE.test(before.trim())
    )
      continue;
    if (sign === "+") posMod = true;
    else negMod = true;
  }
  var harmless = /безвредн/.test(sv);
  var heal =
    /исцел|лечит|восстанавлива|временн[а-я]*\s+(?:пункт|хит)/.test(text);
  var pos = posMod || heal || harmless;
  var negText = text.replace(
    /(?:не\s+(?:дает|даёт|получает|получают|накладывает|имеет|подвергается|подвергаются)|без)\s+[^.;]{0,30}?штраф[а-я]*/g,
    "",
  );
  var neg = negMod || /штраф/.test(negText) || SPELL_DEBUFF_RE.test(negText);
  var svHostile =
    /(воли|воля|стойкост|реакци)/.test(sv) && !harmless;
  var enemy =
    /(?:враг|противник|недруг)[а-я]*\s+(?:получает|получают|оказывается|становится|подверга|страдает|находится|попадает)|(?:на|против|всем|всех|любым|любого|все)\s+(?:ваш[а-я]*\s+)?(?:враг|противник)|(?:враг|противник)[а-я]*\s+в\s+(?:области|радиусе)/.test(
      text,
    );
  var failSave =
    /(?:^|[^а-я])(?:при\s+провале|провалил|проваливш|провалив(?![а-я]))|не\s+прошедш/.test(
      text,
    );
  var targetHit =
    /(?:цель|существо|жертва)\s+(?:оказывается|становится|получает)\s+[^.;]{0,60}(?:парализ|ослеп|оглуш|ошеломл|испуг|тошнот|истощ|утомл|запутан|спутан|опутан|обездвиж|беспомощ|дезориент|штраф|замедл|проклят|окамен|отравлен|ступор|слабост)/.test(
      text,
    );
  var explicitHarm =
    enemy ||
    failSave ||
    targetHit ||
    /штраф/.test(negText) ||
    SPELL_DEBUFF_RE.test(negText);
  var hostile = svHostile || enemy || failSave || targetHit;
  var debuff =
    neg &&
    hostile &&
    (explicitHarm || !pos || enemy || failSave || targetHit);
  if (pos && debuff) return "mixed";
  if (pos) return "buff";
  if (debuff) return "debuff";
  return "";
}

function spellKindBadge(it) {
  var k = spellKind(it);
  if (!k) return "";
  var label =
    k === "buff" ? "бафф" : k === "debuff" ? "дебаф" : "бафф и дебаф";
  return '<span class="spell-kind ' + k + '">' + label + "</span>";
}

// Подсветка в обычном тексте (уже экранированном): кости, +N, −N
var SPELL_TOKEN_RE =
  /(\d*[dк]\d+(?:\s*[+−–—-]\s*\d+(?:\s*\/\s*\d+)?)*|d%)|([+−–—-]\s?[1-9]\d*(?![\d/]))/gi;

function spellFormatChunk(chunk) {
  var out = "";
  var last = 0;
  var m;
  SPELL_TOKEN_RE.lastIndex = 0;
  while ((m = SPELL_TOKEN_RE.exec(chunk))) {
    var tok = m[0];
    var at = m.index;
    var replacement;
    if (m[1] !== undefined) {
      replacement = '<code class="dice">' + tok + "</code>";
    } else {
      var prev = chunk.slice(0, at).replace(/\s+$/, "");
      var prevChar = prev.charAt(prev.length - 1);
      var attached = /[а-яёa-z]/i.test(chunk.charAt(at - 1));
      var before = chunk.slice(Math.max(0, at - 25), at).toLowerCase();
      var after = chunk
        .slice(at + tok.length, at + tok.length + 35)
        .toLowerCase();
      var skip =
        attached ||
        /[\d)/]/.test(prevChar) ||
        spellIsSeparatorDash(chunk, at, before) ||
        spellDamageWindow(chunk, at) ||
        /^\s*(?:\/|[dк]\d|(?:очк[а-я]*\s+)?урон)/.test(after) ||
        /[dк]\d+\s*$/.test(before) ||
        /(?:урона|урон)\s*$/.test(before.trim()) ||
        SPELL_UNIT_END_RE.test(before.trim());
      if (skip) {
        replacement = tok;
      } else {
        replacement =
          '<span class="spell-mod ' +
          (tok.charAt(0) === "+" ? "spell-plus" : "spell-minus") +
          '">' +
          tok +
          "</span>";
      }
    }
    out += chunk.slice(last, at) + replacement;
    last = at + tok.length;
  }
  return out + chunk.slice(last);
}

function spellHighlightHtml(s) {
  return s
    .split(/(<[^>]+>|\x01\d+\x01)/)
    .map(function (part, i) {
      return i % 2 ? part : spellFormatChunk(part);
    })
    .join("");
}

// Строка описания: [[ссылки]], **жирный**, {{TABLE:n}} — таблицы
function spellInlineHtml(text) {
  var links = [];
  var s = String(text || "").replace(
    /\[\[([^|\]]+)\|([^\]]+)\]\]/g,
    function (m, href, label) {
      links.push({ href: href, label: label });
      return "\x01" + (links.length - 1) + "\x01";
    },
  );
  s = escapeHtml(s);
  s = s.replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>");
  s = spellHighlightHtml(s);
  s = s.replace(/\x01(\d+)\x01/g, function (m, i) {
    var l = links[+i];
    return l ? spellLinkHtml(l.href, l.label) : "";
  });
  return s;
}

function spellDescHtml(it) {
  var text = it.description || it.shortDescription || "";
  if (!text) return "";
  var tables = it.tables || [];
  var parts = text
    .split("\n")
    .map(function (line) {
      var l = line.trim();
      if (!l) return "";
      var m = /^\{\{TABLE:(\d+)\}\}$/.exec(l);
      if (m) {
        var t = tables[+m[1]];
        return t ? ruleTableHtml(t, spellInlineHtml) : "";
      }
      var indent = line.length - line.replace(/^\s+/, "").length;
      var pad = indent ? ' style="padding-left:' + (8 + indent * 6) + 'px"' : "";
      if (l.charAt(0) === "•" || /^\d+\. /.test(l))
        return '<p class="spell-li"' + pad + ">" + spellInlineHtml(l) + "</p>";
      if (l.indexOf("## ") === 0)
        return (
          '<h4 class="spell-subhead">' +
          spellInlineHtml(l.slice(3)) +
          "</h4>"
        );
      return "<p>" + spellInlineHtml(l) + "</p>";
    })
    .join("");
  return parts ? '<div class="spell-text">' + parts + "</div>" : "";
}

function spellClassChip(c) {
  var name = escapeHtml(c.name || c.alias);
  var cats = ["classes", "prestige", "npc"];
  for (var i = 0; i < cats.length; i++) {
    if (spellItemExists(cats[i], c.alias)) {
      name =
        '<a href="#/' + cats[i] + "/" + escapeHtml(c.alias) + '">' + name + "</a>";
      break;
    }
  }
  return '<span class="chip">' + name + " " + c.level + " круг</span>";
}

function renderSpell(it) {
  // Ссылки на классы в карточке: ждём списки классов и перерисовываем
  ["classes", "prestige", "npc"].forEach(function (c) {
    if (loadedCats[c] || failedLoads[c]) return;
    ensureList(c, function () {
      if (state.cat === "spells" && state.slug === it.slug) renderDetail();
    });
  });

  var h = '<div class="content spell-card">';
  h += '<span class="back-link" id="backToList">← к списку</span>';
  h +=
    "<h2>" +
    escapeHtml(it.nameRu) +
    '<span class="kind-badge">заклинание</span>' +
    spellKindBadge(it) +
    "</h2>";

  var en = [];
  if (it.nameEn) en.push(escapeHtml(it.nameEn));
  if (en.length) h += '<div class="en-name">' + en.join(" · ") + "</div>";

  var meta = "";
  var schoolVal = "";
  if (it.school) {
    schoolVal = escapeHtml(spellSchoolText(it));
    if (it.schools && it.schools.length) {
      schoolVal +=
        '<div class="spell-extra-schools">' +
        it.schools
          .map(function (sc) {
            return escapeHtml(sc.name + (sc.type ? " (" + sc.type + ")" : ""));
          })
          .join(", ") +
        "</div>";
    }
  }
  meta += spellMetaRow("Школа", schoolVal);
  if (it.castingTime)
    meta += spellMetaRow("Время сотворения", spellInlineHtml(it.castingTime));
  if (it.components)
    meta += spellMetaRow("Компоненты", spellInlineHtml(it.components));
  if (it.range) meta += spellMetaRow("Дистанция", spellInlineHtml(it.range));
  if (it.target) meta += spellMetaRow("Цель", spellInlineHtml(it.target));
  if (it.area) meta += spellMetaRow("Область", spellInlineHtml(it.area));
  if (it.effect) meta += spellMetaRow("Эффект", spellInlineHtml(it.effect));
  if (it.duration)
    meta += spellMetaRow("Длительность", spellInlineHtml(it.duration));
  if (it.savingThrow)
    meta += spellMetaRow("Испытание", spellInlineHtml(it.savingThrow));
  if (typeof it.spellResistance === "number") {
    var sr = spellSrText(it.spellResistance);
    if (sr) meta += spellMetaRow("Устойчивость к магии", escapeHtml(sr));
  }
  if (it.races && it.races.length)
    meta += spellMetaRow(
      "Народ",
      escapeHtml(
        it.races
          .map(function (r) {
            return r.name;
          })
          .join(", "),
      ),
    );
  if (it.god && it.god.name)
    meta += spellMetaRow("Божество", escapeHtml(it.god.name));
  if (it.book) {
    var bookText = escapeHtml(
      it.book + (it.bookAbbreviation ? " (" + it.bookAbbreviation + ")" : ""),
    );
    meta += spellMetaRow("Источник", bookText);
  }
  if (meta) h += '<dl class="meta">' + meta + "</dl>";

  if (it.classes && it.classes.length) {
    h +=
      "<h3>Классы и круги</h3>" +
      '<div class="chips">' +
      it.classes
        .slice()
        .sort(function (a, b) {
          return (a.name || a.alias).localeCompare(b.name || b.alias, "ru");
        })
        .map(spellClassChip)
        .join("") +
      "</div>";
  }

  h += spellDescHtml(it);
  return h + "</div>";
}
