// Аспект Животного, Высший (Animal Aspect, Greater) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 3,
      "name": "Алхимик"
    },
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
      "alias": "druid",
      "level": 3,
      "name": "Друид"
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
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "investigator",
      "level": 3,
      "name": "Следователь"
    },
    {
      "alias": "ranger",
      "level": 3,
      "name": "Следопыт"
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
  "components": "С, Ж, Р/СФ (часть животного)",
  "description": "Это заклинание функционирует подобно [[/spell/animalAspect|аспекту животного]], за исключением того, что вы можете получить два аспекта одновременно или один аспект, который получает дополнительные эффекты, как описано ниже.\n**Лягушка:** Вы получаете скорость плавания, равную половине вашей обычной скорости, и все преимущества скорости плавания.\n**Горилла:** Вы получаете +2 (мастерство) на проверки [[/skill/perception|Внимания]] и +1 (мастерство) к испытаниям Стойкости.\n**Обезьяна:** Вы получаете +4 (мастерство) на проверки [[/skill/acrobatics|Акробатики]].\n**Выдра:** ваша скорость плавания увеличивается до вашей полной скорости, и вам не нужно делать проверки концентрации, чтобы творить заклинания под водой.\n**Енот:** Ваш (мастерство) на проверки [[/skill/disableDevice|Механики]], [[/skill/sleightOfHand|Ловкости рук]] и [[/skill/stealth|Скрытности]] увеличивается до +4.\n**Раптор:** Ваш бонус скорости увеличивается до +30 футов, и вы получаете выгоду от черты [[/feat/run|Бегун]].\n**Ящерица:** Вы получаете +4 (мастерство) на проверки [[/skill/stealth|Скрытности]].",
  "duration": "1 мин./1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Animal Aspect, Greater",
  "nameRu": "Аспект Животного, Высший",
  "range": "на себя",
  "savingThrow": "нет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Вы приобретаете некоторые полезные качества двух животных.",
  "slug": "animalAspectGreater",
  "spellResistance": 2,
  "subSchool": "полиморф",
  "target": "вы сами"
});
