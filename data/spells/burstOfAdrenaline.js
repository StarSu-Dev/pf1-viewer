// Прилив адреналина (Burst of Adrenaline) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 прерывающее действие",
  "classes": [
    {
      "alias": "mesmerist",
      "level": 1,
      "name": "Гипнотизёр"
    },
    {
      "alias": "spiritualist",
      "level": 1,
      "name": "Спиритуалист"
    },
    {
      "alias": "psychic",
      "level": 1,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы задействуете внутренние резервы силы своего тела. Когда вы собираетесь сделать бросок d20 на основе [[/ability/strength|Силы]], [[/ability/dexterity|Ловкости]] или [[/ability/constitution|Выносливости]], вы можете разыграть это заклинание, чтобы получить бонус улучшения +8 к [[/ability/strength|Силе]], [[/ability/dexterity|Ловкости]] или [[/ability/constitution|Выносливости]] для этого броска, но после этого вы утомлены на 1 раунд.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Burst of Adrenaline",
  "nameRu": "Прилив адреналина",
  "range": "на себя",
  "savingThrow": "нет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Получите бонус +8 к Сил, Лвк или Вын на один бросок, а затем утомитесь на 1 раунд.",
  "slug": "burstOfAdrenaline",
  "spellResistance": 0,
  "target": "вы сами"
});
