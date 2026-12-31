// Священная Связь (Sacred Bond) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 раунд",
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
      "alias": "inquisitor",
      "level": 2,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 3,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 2,
      "name": "Паладин"
    }
  ],
  "components": "С, Ж, Ф (пара золотых браслетов 100 зм каждый, которые носят и вы, и цель)",
  "description": "Чтобы использовать это заклинание, вы сначала касаетесь предполагаемого получателя, создавая эмпатическое поле целительных энергий между вами.\nПосле того, как заклинание прочитано, вы и цель можете накладывать заклинания воплощения (исцеления) с диапазоном касания друг на друга, пока вы находитесь в пределах досягаемости (25 футов + 5 футов/2 УЗ). Если вы или цель удалите свой браслет, заклинание немедленно заканчивается.",
  "duration": "10 мин./1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Sacred Bond",
  "nameRu": "Священная Связь",
  "range": "касание; см. текст",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Применяйте касательные целительные заклинания на расстоянии.",
  "slug": "sacredBond",
  "spellResistance": 2,
  "subSchool": "исцеление",
  "target": "существо (которого коснулись)"
});
