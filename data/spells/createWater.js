// Создание воды (Create Water) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 0,
      "name": "Адепт"
    },
    {
      "alias": "druid",
      "level": 0,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 0,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 0,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 0,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 0,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 0,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 0,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 0,
      "name": "Охотник"
    },
    {
      "alias": "paladin",
      "level": 1,
      "name": "Паладин"
    },
    {
      "alias": "shaman",
      "level": 0,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание создает хорошую питьевую воду, чистую, вроде дождевой. Ее можно создать так, чтобы она поместилась только в сосуд. Также ее можно создать в область втрое большего размера, чтобы она разлилась или наполнила несколько сосудов поменьше. Вода исчезает через день, если не будет использована раньше.\nПримечание: Заклинания школы воплощения не могут создавать субстанции и предметы внутри существ. Вода весит около 8 фунтов за галлон. В одном кубическом футе воды примерно 8 галлонов, и весит он около 60 фунтов.",
  "duration": "мгновенное",
  "effect": "до 2 галлонов воды/1 УЗ",
  "kind": "spell",
  "nameEn": "Create Water",
  "nameRu": "Создание воды",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Создает 2 галлона/У3 чистой воды.",
  "slug": "createWater",
  "spellResistance": 0,
  "subSchool": "созидание,вода"
});
