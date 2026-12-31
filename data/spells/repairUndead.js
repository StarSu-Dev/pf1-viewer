// Ремонт нежити (Repair Undead) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Когда вы прикасаетесь к нежити, вы направляете негативную энергию, которая исцеляет ее на 1d8 единиц урона + 1 за уровень заклинателя (максимум +5). Это заклинание не действует на живых существ, за исключением тех, кто лечится негативной энергией - они также исцеляются заклинанием.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Repair Undead",
  "nameRu": "Ремонт нежити",
  "range": "касание",
  "savingThrow": "Воли 1/2 урона (безвредно)",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Исцеляет одну нежить на 1d8 + 1/УЗ ПЗ (максимум +5).",
  "slug": "repairUndead",
  "spellResistance": 2,
  "target": "одна нежить (которую коснулись); см. текст"
});
