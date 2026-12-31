// Дубовая кожа (Barkskin) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "druid",
      "level": 2,
      "name": "Друид"
    },
    {
      "alias": "unchainedSummoner",
      "level": 2,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "summoner",
      "level": 2,
      "name": "Призыватель"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    },
    {
      "alias": "ranger",
      "level": 2,
      "name": "Следопыт"
    },
    {
      "alias": "shaman",
      "level": 2,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Дубовая кожа делает более прочной шкуру заколдованного существа. Она дает ему бонус +2 (усиление) к уже имеющейся природной броне. Этот бонус увеличивается на +1 за каждые ваши 3 УЗ после З-го, до максимума +5 на 12-м уровне.\nБонус усиления от дубовой кожи складывается с естественной броней существа, но не с другими эффектами, дающими бонус усиления к естественной броне. Если для существа не указано никакой естественной брони, считается, что его базовый модификатор естественной брони равен 0.",
  "duration": "10 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Barkskin",
  "nameRu": "Дубовая кожа",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Дает +2 (усиление) или более к естественной броне.",
  "slug": "barkskin",
  "spellResistance": 2,
  "target": "одно живое существо (которого коснулись)"
});
