// Защита от смерти (Death Ward) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 4,
      "name": "Алхимик"
    },
    {
      "alias": "witch",
      "level": 4,
      "name": "Ведьма"
    },
    {
      "alias": "druid",
      "level": 5,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 4,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 4,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 4,
      "name": "Инквизитор"
    },
    {
      "alias": "medium",
      "level": 4,
      "name": "Медиум"
    },
    {
      "alias": "occultist",
      "level": 4,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 4,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 4,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 5,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 4,
      "name": "Паладин"
    },
    {
      "alias": "investigator",
      "level": 4,
      "name": "Следователь"
    },
    {
      "alias": "spiritualist",
      "level": 4,
      "name": "Спиритуалист"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Существо получает +4 (боевой дух) к прохождению испытаний против магии смерти (от заклинаний и иных эффектов). Оно вправе попробовать пройти испытание для отмены эффекта даже в тех случаях, когда эта возможность не предоставляется. Существо становится невосприимчивым к вытягиванию жизни, а также к любым воздействиям негативной энергии, включая ее проведение. Это заклинание не устраняет отрицательные уровни, которые у существа уже есть, однако временно отменяет все штрафы за их наличие.\nЗащита от смерти не защищает от атак любого другого типа, даже если они летальны.",
  "duration": "1 мин/1 УЗ",
  "kind": "spell",
  "nameEn": "Death Ward",
  "nameRu": "Защита от смерти",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Дает защиту от смертельных эффектов и негативной энергии.",
  "slug": "deathWard",
  "spellResistance": 2,
  "target": "одно живое существо (которого коснулись)"
});
