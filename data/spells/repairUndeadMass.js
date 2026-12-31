// Ремонт нежити, массовый (Repair Undead, Mass) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "spiritualist",
      "level": 5,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы направляете негативную энергию, которая исцеляет одну нежить/1 УЗ на 1d8 единиц урона + 1 за уровень заклинателя (максимум +20). Это заклинание не действует на живых существ, за исключением тех, кто лечится негативной энергией - они также исцеляются заклинанием.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Repair Undead, Mass",
  "nameRu": "Ремонт нежити, массовый",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли 1/2 урона (безвредно)",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Исцеляет одну нежить/1 УЗ на 1d8 + 1/УЗ ПЗ.",
  "slug": "repairUndeadMass",
  "spellResistance": 2,
  "target": "одна нежить/1 УЗ; все в пределах 30 футов друг от друга"
});
