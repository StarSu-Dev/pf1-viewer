// Бодрость (Invigorate) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "bard",
      "level": 1,
      "name": "Бард"
    },
    {
      "alias": "mesmerist",
      "level": 1,
      "name": "Гипнотизёр"
    },
    {
      "alias": "medium",
      "level": 1,
      "name": "Медиум"
    },
    {
      "alias": "skald",
      "level": 1,
      "name": "Скальд"
    },
    {
      "alias": "psychic",
      "level": 1,
      "name": "Экстрасенс"
    }
  ],
  "components": "С",
  "description": "Это заклинание прогоняет чувство усталости. Пока действует заклинание, цель не получает штрафов от состояний усталость или истощение. Однако, эффект бодрости - всего лишь иллюзия, а не замена настоящего отдыха или передышки. Когда заклинание заканчивается, субъект получает 1d6 пунктов несмертельного урона вместе с возвращением в исходное состояние. Существо может находиться под воздействием только одного заклинания бодрости за раз; если оно наложено на это существо второй раз, первый эффект немедленно завершается.",
  "duration": "10 мин./1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Invigorate",
  "nameRu": "Бодрость",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа иллюзии",
  "schoolAlias": "illusion",
  "shortDescription": "Временно снимает усталость или истощение.",
  "slug": "invigorate",
  "spellResistance": 2,
  "subSchool": "фикция",
  "target": "существо (которого коснулись)"
});
