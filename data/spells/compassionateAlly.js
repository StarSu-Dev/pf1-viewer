// Сострадательный Союзник (Compassionate Ally) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
    },
    {
      "alias": "wizard",
      "level": 2,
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
      "alias": "medium",
      "level": 2,
      "name": "Медиум"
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
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "При виде раненого союзника цель немедленно сбивается со своего текущего курса действий и бросается оказывать помощь. Если цель обладает лечебными заклинаниями или магическими предметами, она использует их, чтобы помочь раненому союзнику. Если нет, цель предоставляет помощь, выполнив проверку [[/skill/heal|Лечения]]. Цель остается с раненым союзником, чтобы обеспечить безопасность, и отказывается покинуть союзника до тех пор, пока его раны не будут полностью обработаны или заклинание не закончится, но в противном случае сможет защитить себя и предпринять атаки.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Compassionate Ally",
  "nameRu": "Сострадательный Союзник",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Цель вынуждена помочь раненому союзнику.",
  "slug": "compassionateAlly",
  "spellResistance": 1,
  "subSchool": "принуждение,эмоция,разум",
  "target": "одно существо"
});
