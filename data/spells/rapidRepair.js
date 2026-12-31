// Быстрый Ремонт (Rapid Repair) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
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
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Выбранная конструкция получает [[/bestiary/appendix/universalMonsterRules?scroll=fastHealing|быстрое исцеление]] 5. Этот эффект не складывается с любым быстрым исцелением, которое уже есть у конструкций. Быстрое исцеление не работает на уничтоженных конструкциях или на тех, чьи ПЗ были доведены до 0.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Rapid Repair",
  "nameRu": "Быстрый Ремонт",
  "range": "касание",
  "savingThrow": "Стойкость отменяет (безвредно)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "schools": [
    {
      "alias": "wuXingMetal",
      "name": "Школа металла",
      "type": "У-син"
    }
  ],
  "shortDescription": "Конструкции получают быстрое лечение 5.",
  "slug": "rapidRepair",
  "spellResistance": 2,
  "target": "конструкция (которой коснулись)"
});
