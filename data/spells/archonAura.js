// Аура Архона (Archon's Aura) — spells
addEntry("spells", {
  "area": "эманация радиусом 20 футов с центром на вас",
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "cleric",
      "level": 3,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 3,
      "name": "Жрец Войны"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 3,
      "name": "Оракул"
    },
    {
      "alias": "paladin",
      "level": 3,
      "name": "Паладин"
    }
  ],
  "components": "С, Ж",
  "description": "Вы получаете мощную ауру, похожую на ауру угрозы [[/bestiary/beast/archon|архона]]. Любое враждебное существо в радиусе 20 футов от вас должно пройти испытания Воли, чтобы противостоять эффектам этой ауры. При провале, существо получает штраф -2 к броскам атаки и испытаниям, и КБ до конца действия заклинания или до тех пор, пока оно не ударит вас успешно атакой. Существо, которое успешно сопротивляется эффекту или прервавшее его, больше не может быть затронуто конкретно этой Аурой архонта.",
  "duration": "1 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Archon's Aura",
  "nameRu": "Аура Архона",
  "range": "20 футов",
  "savingThrow": "Воли отменяет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Аура снижает вражеские атаки и КБ.",
  "slug": "archonAura",
  "spellResistance": 1,
  "subSchool": "добро,принципиальность"
});
