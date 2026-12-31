// Разрушение чар (Break Enchantment) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 минута",
  "classes": [
    {
      "alias": "adept",
      "level": 5,
      "name": "Адепт"
    },
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 4,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 5,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 4,
      "name": "Гипнотизёр"
    },
    {
      "alias": "cleric",
      "level": 5,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 5,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 5,
      "name": "Инквизитор"
    },
    {
      "alias": "medium",
      "level": 4,
      "name": "Медиум"
    },
    {
      "alias": "occultist",
      "level": 4,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 5,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 5,
      "name": "Оракул"
    },
    {
      "alias": "paladin",
      "level": 4,
      "name": "Паладин"
    },
    {
      "alias": "skald",
      "level": 4,
      "name": "Скальд"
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
    },
    {
      "alias": "shaman",
      "level": 5,
      "name": "Шаман"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание снимает с существ эффекты очарования, а также превращения и проклятия. Разрушение чар способно обратить вспять даже эффект мгновенного действия. Для каждого разрушаемого эффекта вам нужно сделать проверку УЗ (1d20+У3, максимум +15) со СЛ 11 + УЗ снимаемого эффекта. В случае вашего успеха соответствующее заклятие, проклятие или иной эффект спадают с существа. Если речь идет о проклятой волшебной вещи, то СЛ задачи соответствует СЛ испытания против самого проклятия. Если заклинание относится к числу тех, что нельзя снять рассеиванием магии или превращением камня в плоть, разрушение чар может сработать, но только если заклинание относится к 5 кругу или ниже.\nПри помощи разрушения чар нельзя расколдовать настоящую проклятую волшебную вещь, но, применив это заклинание, можно освободить существо от воздействия подобного предмета.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Break Enchantment",
  "nameRu": "Разрушение чар",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "см. текст",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Избавляет от очарования, превращения и проклятия.",
  "slug": "breakEnchantment",
  "spellResistance": 0,
  "target": "до одного существа за уровень; все в пределах 30 футов друг от друга"
});
