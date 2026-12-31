"use strict";

// ── Ленивая загрузка данных ───────────────────────────────
// viewer/data/<категория>/index.js — краткие записи для списков,
// <категория>/<slug>.js — полная запись, грузится при открытии карточки.
// Поэтому archetypes (11 МБ суммарно) не грузится целиком: список
// архетипов класса берётся из index.js, а карточка архетипа — из
// одного маленького файла.

// Разделы сайта: для каждого — папка viewer/data/<категория>/
var DATA_CATS = [
  "classes",
  "prestige",
  "npc",
  "traits",
  "skills",
  "races",
  "bestiary",
  "spells",
  "rules",
];

// Категория → true: index.js загружен (список готов)
var loadedCats = {};
// Ключи неудачных загрузок — чтобы не повторять запрос в бесконечном цикле
var failedLoads = {};

function loadScript(src, cb) {
  var s = document.createElement("script");
  // Локальная разработка: без кэша. На Pages кэш и так 10 минут.
  s.src = src + (location.port ? "?t=" + Date.now() : "");
  s.onload = function () {
    cb(true);
  };
  s.onerror = function () {
    console.error("Не удалось загрузить " + src);
    cb(false);
  };
  document.head.appendChild(s);
}

// Загружает краткие записи категории (для списка), затем cb(ok)
function ensureList(cat, cb) {
  if (loadedCats[cat]) {
    if (cb) cb(!failedLoads[cat]);
    return;
  }
  loadedCats[cat] = true;
  var src = "data/" + cat + "/index.js";
  loadScript(src, function (ok) {
    if (!ok) failedLoads[cat] = true;
    // Свои существа из localStorage добавляются к бестиарию после индекса
    if (cat === "bestiary" && window.beastAttachCustom) beastAttachCustom();
    updateHomeCounts();
    if (cb) cb(ok);
  });
}

// Загружает полную запись (карточка), затем cb(ok). Список должен быть готов.
function ensureEntry(cat, slug, cb) {
  var key = cat + "/" + slug;
  if (failedLoads[key]) {
    if (cb) cb(false);
    return;
  }
  var items = window.PF1_ITEMS;
  for (var i = 0; i < items.length; i++) {
    if (items[i]._cat === cat && items[i].slug === slug && !items[i]._partial) {
      if (cb) cb(true);
      return;
    }
  }
  loadScript("data/" + cat + "/" + slug + ".js", function (ok) {
    if (!ok) failedLoads[key] = true;
    if (cb) cb(ok);
  });
}

// ── Архетипы ──────────────────────────────────────────────
// Плоский список кратких записей + индекс по родительскому классу
var ARCHETYPES = [];
var ARCH_BY_CLASS = {};
var archetypesLoaded = false;

function ensureArchetypes(cb) {
  if (archetypesLoaded) {
    if (cb) cb(!failedLoads.__archetypes);
    return;
  }
  archetypesLoaded = true;
  loadScript("data/archetypes/index.js", function (ok) {
    if (!ok) failedLoads.__archetypes = true;
    if (ok) buildArchIndex();
    if (cb) cb(ok);
  });
}

function buildArchIndex() {
  ARCHETYPES = window.PF1_ITEMS.filter(function (x) {
    return x._cat === "archetypes";
  });
  ARCH_BY_CLASS = {};
  ARCHETYPES.forEach(function (a) {
    if (!a.classSlug) return;
    (ARCH_BY_CLASS[a.classSlug] = ARCH_BY_CLASS[a.classSlug] || []).push(a);
  });
}

// Полная запись архетипа заменяет краткую в общем списке (addEntry)
function ensureArchEntry(slug, cb) {
  ensureEntry("archetypes", slug, function (ok) {
    if (ok) buildArchIndex();
    if (cb) cb(ok);
  });
}
