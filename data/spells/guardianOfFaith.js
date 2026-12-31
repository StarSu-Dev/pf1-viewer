// Хранитель веры (Guardian of Faith) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "cleric",
      "level": 4,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 4,
      "name": "Жрец Войны"
    },
    {
      "alias": "omdura",
      "level": 4,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 4,
      "name": "Оракул"
    },
    {
      "alias": "paladin",
      "level": 4,
      "name": "Паладин"
    }
  ],
  "components": "С, Ж, Р (пергамент с написанным на нем священным текстом)",
  "description": "Цель получает выгоду от [[/spell/shieldOfFaith|щита веры]] и вашего выбора [[/spell/protectionFromChaos|защиты от хаоса]], [[/spell/protectionFromEvil|защиты от зла]], [[/spell/protectionFromGood|защиты от добра]] или [[/spell/protectionFromLaw|защиты от принципиальности]]. В качестве сопутствующего действия цель может передать это заклинание союзнику, которого коснулась, который становится новой целью заклинания.\nДескриптор мировоззрения этого заклинания совпадает с дескриптором мировоззрения защитного заклинания, которое вы выбрали при его использовании. Например, предоставление цели [[/spell/protectionFromEvil|защиты от зла]] дает этому заклинанию дескриптор добро.",
  "duration": "1 минута/УЗ",
  "kind": "spell",
  "nameEn": "Guardian of Faith",
  "nameRu": "Хранитель веры",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Цель защищена щитом веры и защитным заклинанием и может передавать эффекты другому существу.",
  "slug": "guardianOfFaith",
  "spellResistance": 0,
  "subSchool": "см. текст",
  "target": "один союзник"
});
