// Фантомный объект, великий (Major Phantom Object) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "10 минут",
  "classes": [
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 5,
      "name": "Гипнотизёр"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 5,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание действует как [[/spell/majorCreation|великое созидание]], за исключением случаев, отмеченных выше, и созданный объект является полуреальной иллюзией. Любое существо, которое взаимодействует с объектом, может пройти испытание Воли, успех заставляет объект перестать существовать. [[/race/gnome|Гном]], читающий это заклинание, может сделать проверку [[/skill/spellcraft|Колдовства]] вместо любой проверки [[/skill/craft|Ремесла]], необходимой для создания сложного предмета.",
  "duration": "10 минут/уровень (П)",
  "effect": "иллюзорный, никому не принадлежащий, немагический объект до 1 куб. футов/уровень",
  "kind": "spell",
  "nameEn": "Major Phantom Object",
  "nameRu": "Фантомный объект, великий",
  "races": [
    {
      "alias": "gnome",
      "name": "Гном"
    }
  ],
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа иллюзии",
  "schoolAlias": "illusion",
  "shortDescription": "Создает один предмет, который является полуреальной иллюзией.",
  "slug": "majorPhantomObject",
  "spellResistance": 1,
  "subSchool": "тень"
});
