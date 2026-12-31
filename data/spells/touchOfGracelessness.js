// Прикосновение Изящества (Touch of Gracelessness) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 1,
      "name": "Бард"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 1,
      "name": "Гипнотизёр"
    },
    {
      "alias": "bloodrager",
      "level": 1,
      "name": "Кровавая ярость"
    },
    {
      "alias": "skald",
      "level": 1,
      "name": "Скальд"
    },
    {
      "alias": "spiritualist",
      "level": 1,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "С одним касанием вы превращаете существо в неуклюжего клоуна.\nЦель получает штраф к [[/ability/dexterity|Ловкости]], равный 1d6 + 1 за два уровня заклинателя (максимум 1d6 + 5). Это наказание не может снизить показатель [[/ability/dexterity|Ловкости]] цели ниже 1.\nКроме того, если объект движется более чем в два раза быстрее, он падает. Если субъект летит, его маневренность уменьшается на один шаг (идеальная маневренность становится хорошей, хорошая становится средней и т. д.).\nУспешное испытание Стойкости вдвое снижает штраф к [[/ability/dexterity|Ловкости]] и сводит на нет вероятность падения или снижения маневренности.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Touch of Gracelessness",
  "nameRu": "Прикосновение Изящества",
  "range": "касание",
  "savingThrow": "Стойкость частично",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Субъект теряет 1d6 + 1 Ловкость/2 УЗ и может упасть.",
  "slug": "touchOfGracelessness",
  "spellResistance": 1,
  "target": "существо (которого коснулись)"
});
