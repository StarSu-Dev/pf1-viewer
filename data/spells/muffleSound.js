// Приглушить звук (Muffle Sound) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 раунд",
  "classes": [
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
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
      "alias": "inquisitor",
      "level": 2,
      "name": "Инквизитор"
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
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы подавляете звуки, издаваемые целями, предоставляя им бонус +4 к проверкам [[/skill/stealth|Скрытности]]. У целей есть 20% шанс провала заклинания при чтении заклинаний со словесным компонентом или при использовании способностей, которые полагаются на звуковые компоненты (например, некоторые выступления барда). Это заклинание не препятствует способности цели слышать другие звуки и не обеспечивает защиты от языковых или звуковых заклинаний и эффектов.",
  "duration": "1 минута/УЗ (П)",
  "kind": "spell",
  "nameEn": "Muffle Sound",
  "nameRu": "Приглушить звук",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа иллюзии",
  "schoolAlias": "illusion",
  "shortDescription": "Союзники получают бонус к проверкам Скрытности, но рискуют провалить заклинания со словесным компонентом.",
  "slug": "muffleSound",
  "spellResistance": 1,
  "subSchool": "морок",
  "target": "1 союзник/УЗ"
});
