// Касание вампира (Vampiric Touch) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 3,
      "name": "Антипаладин"
    },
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
      "level": 3,
      "name": "Гипнотизёр"
    },
    {
      "alias": "magus",
      "level": 3,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 3,
      "name": "Кровавая ярость"
    },
    {
      "alias": "medium",
      "level": 3,
      "name": "Медиум"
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
    },
    {
      "alias": "psychic",
      "level": 3,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Предприняв успешную атаку касанием в ближнем бою, вы наносите цели 1d6 урона за 2 У3 (максимум 10d6). Вы получаете временные П3, равные нанесенному урону. Вы не можете получить больше П3, чем у существа было перед атакой + значение его Выносливости (то есть столько, сколько надо, чтобы его убить). Временные ПЗ исчезают через час.",
  "duration": "мгновенное/1 час; см. текст",
  "kind": "spell",
  "nameEn": "Vampiric Touch",
  "nameRu": "Касание вампира",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Касание наносит 1d6 урона/2 УЗ и дает столько же временных П3 заклинателю.",
  "slug": "vampiricTouch",
  "spellResistance": 1,
  "target": "одно живое существо (которого коснулись)"
});
