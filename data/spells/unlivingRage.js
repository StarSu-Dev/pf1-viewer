// Неживая ярость (Unliving Rage) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 3,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 2,
      "name": "Гипнотизёр"
    },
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
      "alias": "spiritualist",
      "level": 3,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание действует как [[/spell/rage|ярость]], за исключением того, что действует только на нежить и поддерживает их некромантической энергией, а не эмоциями. Каждое затронутое существо получает нечестивый бонус +2 к [[/ability/strength|Силе]] и [[/ability/charisma|Харизме]], нечестивый бонус +1 к испытаниям Воли и -2 штраф к КБ. В остальном эффект идентичен ярости [[/class/barbarian|варвара]].",
  "duration": "концентрация + 1 раунд/УЗ (П)",
  "kind": "spell",
  "nameEn": "Unliving Rage",
  "nameRu": "Неживая ярость",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "нет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "+2 к Сил и Хар, +1 к испытаниям Воли, -2 к КБ только для нежити.",
  "slug": "unlivingRage",
  "spellResistance": 1,
  "target": "одна согласная нежить/3 УЗ; все в пределах 30 футов друг от друга"
});
