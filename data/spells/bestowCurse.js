// Проклятие (Bestow Curse) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 3,
      "name": "Адепт"
    },
    {
      "alias": "antipaladin",
      "level": 3,
      "name": "Антипаладин"
    },
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 3,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 4,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 3,
      "name": "Гипнотизёр"
    },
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
      "alias": "bloodrager",
      "level": 4,
      "name": "Кровавая ярость"
    },
    {
      "alias": "medium",
      "level": 2,
      "name": "Медиум"
    },
    {
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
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
      "alias": "spiritualist",
      "level": 3,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 3,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Вы проклинаете свою цель, накладывая на нее один из следующих эффектов.\n• снижение одной характеристики на 6 (до минимума в 1);\n• -4 ко всем испытаниям, атакам, проверкам характеристик и навыков;\n• каждый ход проклятое существо способно действовать с вероятностью 50%; при провале броска d100 оно не может ничего делать.\nВы можете изобретать собственные проклятия, но они должны быть не могущественнее описанных выше.\nНаложенное таким образом проклятие нельзя рассеять, но его можно снять при помощи заклинаний желание, ограниченное желание, разрушение чар, снятие проклятия или чудо.\nПроклятие нейтрализует снятие проклятия.",
  "duration": "постоянное",
  "kind": "spell",
  "nameEn": "Bestow Curse",
  "nameRu": "Проклятие",
  "range": "касание",
  "savingThrow": "Воли отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "-6 к одной характеристике, или -4 к атакам, испытаниям и проверкам, или вероятность потери любого действия 50%.",
  "slug": "bestowCurse",
  "spellResistance": 1,
  "target": "существо (которого коснулись)"
});
