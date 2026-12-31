// Усиление святой воды (Empower Holy Water) — spells
addEntry("spells", {
  "book": "Undead Slayer's Handbook",
  "bookAbbreviation": "USH",
  "bookAlias": "undeadSlayerHandbook",
  "bookOrder": 1000,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
    },
    {
      "alias": "paladin",
      "level": 1,
      "name": "Паладин"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    }
  ],
  "components": "С, Ж",
  "description": "Вы усиливаете флакон со святой водой для нанесения дополнительного урона по нежити. Вы можете усилить 1 флакон на 4-м уровне, 2 на 8-м и 3 на 12-м уровне. Когда усиленная колба кидается в нежить, она наносит дополнительный урон, равный вашему УЗ (максимум +10) при прямом попадании, и половину этого урона (максимум +5) существам, получившим урон по области. Этот дополнительный урон является уроном от позитивной энергии, и не оказывает эффекта на живые существа.",
  "duration": "1 минута/УЗ",
  "kind": "spell",
  "nameEn": "Empower Holy Water",
  "nameRu": "Усиление святой воды",
  "range": "касание",
  "savingThrow": "нет (предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Усильте флакон святой воды для дополнительного урона нежити.",
  "slug": "empowerHolyWater",
  "spellResistance": 0,
  "subSchool": "добро",
  "target": "один или несколько флаконов святой воды"
});
