// Токсический Подарок (Toxic Gift) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 2,
      "name": "Антипаладин"
    },
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы можете разыграть это заклинание, только если вы в настоящее время отравлены ядом. Вы обращаетесь к яду в своем теле и дублируете его эффекты в цели, на которую теперь воздействует тот же самый яд, которым вы отравлены, за исключением того, что оно использует СЛ этого заклинания вместо СЛ яда. Если вы затронуты более чем одним ядом, вы должны выбрать один, чтобы поразить цель.",
  "duration": "мгновенное; см. текст",
  "kind": "spell",
  "nameEn": "Toxic Gift",
  "nameRu": "Токсический Подарок",
  "range": "касание",
  "savingThrow": "Стойкость отменяет (см. текст)",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Цель переносит эффект яда от вас.",
  "slug": "toxicGift",
  "spellResistance": 1,
  "subSchool": "яд",
  "target": "живое существо (которого коснулись)"
});
