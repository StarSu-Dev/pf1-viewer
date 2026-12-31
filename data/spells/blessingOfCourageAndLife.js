// Благословение отваги и жизни (Blessing of Courage and Life) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "cleric",
      "level": 2,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 2,
      "name": "Жрец Войны"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 2,
      "name": "Оракул"
    },
    {
      "alias": "paladin",
      "level": 2,
      "name": "Паладин"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "С этой молитвой вы оказываете длительную помощь раненому существу. Пока эффект длится, цель получает бонус +2 (боевой дух) к проверкам против эффектов страха и смерти. В любой момент, пока заклинание действует, цель может закончить заклинание быстрым действием для выброса исцеляющей энергии. Цель теряет бонус к проверкам, но излечивается от 1d8 + 1 ПЗ за уровень заклинателя (максимум +10).",
  "duration": "1 мин./уровень; см. текст",
  "kind": "spell",
  "nameEn": "Blessing of Courage and Life",
  "nameRu": "Благословение отваги и жизни",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "+2 к проверкам против страха и смерти.",
  "slug": "blessingOfCourageAndLife",
  "spellResistance": 2,
  "subSchool": "исцеление",
  "target": "одно живое существо"
});
