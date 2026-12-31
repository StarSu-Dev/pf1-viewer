// Мифическое разрушение (Mythic Severance) — spells
addEntry("spells", {
  "book": "Mythic Adventures",
  "bookAbbreviation": "MA",
  "bookAlias": "mythicAdventures",
  "bookOrder": 100,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 4,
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
      "level": 4,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 4,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 3,
      "name": "Инквизитор"
    },
    {
      "alias": "medium",
      "level": 2,
      "name": "Медиум"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 4,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 3,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы ограничиваете доступ цели к ее мифической силе. Каждый раз, когда цель пытается наложить мифическое заклинание, расходовать мифическую силу для активации способности пути или использовать любой другой эффект, требующий затрат использования мифической силы, она должна попытаться пройти испытание Воли против СЛ этого заклинания. Если она проваливает это испытание, существо теряет свое действие, и способность, которую оно пыталось использовать, не имеет никакого эффекта.\nЭто заклинание не действует на мифические способности, которые не требуют от цели расходования мифической силы.",
  "duration": "постоянное",
  "kind": "spell",
  "nameEn": "Mythic Severance",
  "nameRu": "Мифическое разрушение",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Ограничьте доступ цели к мифической силе.",
  "slug": "mythicSeverance",
  "spellResistance": 1,
  "subSchool": "проклятье",
  "target": "одно существо"
});
