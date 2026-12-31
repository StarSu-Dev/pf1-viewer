// Огненные руны (Fiery Runes) — spells
addEntry("spells", {
  "book": "Melee Tactics Toolbox",
  "bookAbbreviation": "MeTT",
  "bookAlias": "meleeTacticsToolbox",
  "bookOrder": 1000,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 2,
      "name": "Друид"
    },
    {
      "alias": "magus",
      "level": 2,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 2,
      "name": "Кровавая ярость"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы заряжаете оружие магической руной огня. Когда использующий оружие успешно наносит удар противнику в ближнем бою с помощью этого оружия, он может разрядить руну как быстрое действие, чтобы нанести цели 1d4+1 урона огнем. Этот урон не умножается при критическом ударе. Если цель имеет УкМ, вы проходите проверку УЗ (1d20+УЗ) против этого УкМ, когда руна разряжается. Если УкМ руне было успешным, заклинание рассеивается; иначе, руна наносит урон как обычно.\nЗа каждые 2 УЗ после 3-го, руна наносит дополнительно 1d4+1 урона огнем (2d4+2 на 5-м, 3d4+3 на 7-м и т.д.) вплоть до максимума в 5d4+5 урона огнем на 11 УЗ.",
  "duration": "1 минута/УЗ или пока не сработает (см. текст)",
  "kind": "spell",
  "nameEn": "Fiery Runes",
  "nameRu": "Огненные руны",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Зарядите оружие ближнего боя огненной руной, наносящей дополнительный урон.",
  "slug": "fieryRunes",
  "spellResistance": 1,
  "subSchool": "огонь",
  "target": "оружие ближнего боя (которого коснулись)"
});
