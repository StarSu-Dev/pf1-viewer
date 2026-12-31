// Взрыв Крапивы (Burst Of Nettles) — spells
addEntry("spells", {
  "area": "взрыв радиусом 10 футов",
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "druid",
      "level": 3,
      "name": "Друид"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    }
  ],
  "components": "С, Ж",
  "description": "Вы выпускаете взрыв колючей и сочащейся кислотой крапивы. Существа в области взрыва получают 3d6 единиц урона плюс 1d6 пунктов кислотного урона в следующем раунде. Те, кто проходят испытание, получают половину урона от первоначального взрыва и не получают урона кислотой в следующем раунде.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Burst Of Nettles",
  "nameRu": "Взрыв Крапивы",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Реакции 1/2 урона",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Взрыв наносит 3d6 урона и 1d6 кислоты.",
  "slug": "burstOfNettles",
  "spellResistance": 1,
  "subSchool": "кислота"
});
