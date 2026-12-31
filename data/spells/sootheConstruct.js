// Успокоение Конструкции (Soothe Construct) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 раунд",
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
      "alias": "occultist",
      "level": 4,
      "name": "Оккультист"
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
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы успокаиваете стихийный дух выбранной конструкции, уменьшая его шанс сойти с ума на 1d4% за четыре уровня заклинателя (максимум 5d4%). Если заклинание применить на конструкции, которая уже пришла в бешенство, и вы являетесь ее хозяином, вы можете немедленно бросить d100, чтобы завершить состояние берсерка конструкции, она вернется в обычный режим, и шанс берсерка вернется к 0%.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Soothe Construct",
  "nameRu": "Успокоение Конструкции",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "schools": [
    {
      "alias": "wuXingMetal",
      "name": "Школа металла",
      "type": "У-син"
    }
  ],
  "shortDescription": "Уменьшите шанс ярости конструкции.",
  "slug": "sootheConstruct",
  "spellResistance": 0,
  "target": "одна конструкция"
});
