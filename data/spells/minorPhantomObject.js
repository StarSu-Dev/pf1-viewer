// Малый фантомный объект (Minor Phantom Object) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 минута",
  "classes": [
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 4,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 4,
      "name": "Гипнотизёр"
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
  "description": "Это заклинание действует как [[/spell/minorCreation|малое созидание]], за исключением того, что созданный объект является полуреальной иллюзией. Любое существо, которое взаимодействует с объектом, может пройти испытание Воли, успех заставляет объект перестать существовать. [[/race/gnome|Гном]], читающий это заклинание, может сделать проверку [[/skill/spellcraft|Колдовства]] вместо любой проверки [[/skill/craft|Ремесла]], необходимой для создания сложного предмета.",
  "duration": "10 минут/уровень (П)",
  "effect": "иллюзорный, никому не принадлежащий, немагический объект неживой растительной материи, до 1 куб. футов/уровень",
  "kind": "spell",
  "nameEn": "Minor Phantom Object",
  "nameRu": "Малый фантомный объект",
  "races": [
    {
      "alias": "gnome",
      "name": "Гном"
    }
  ],
  "range": "0 футов",
  "savingThrow": "Воли отменяет",
  "school": "Школа иллюзии",
  "schoolAlias": "illusion",
  "shortDescription": "Создает один предмет неживой растительной материи, который является полуреальной иллюзией.",
  "slug": "minorPhantomObject",
  "spellResistance": 1,
  "subSchool": "фикция,разум"
});
