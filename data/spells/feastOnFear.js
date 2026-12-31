// Пир на страхе (Feast on Fear) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 4,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 5,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 4,
      "name": "Гипнотизёр"
    },
    {
      "alias": "skald",
      "level": 4,
      "name": "Скальд"
    },
    {
      "alias": "spiritualist",
      "level": 5,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 5,
      "name": "Шаман"
    },
    {
      "alias": "psychic",
      "level": 5,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Каждый раунд, как основное действие, вы можете нацелить на одно живое существо до 9 КЗ и поразить его ужасающими волнами силы. Если цель проваливает испытание, она впадает в панику на 1d4 раунда, а вы получаете 5 временных ПЗ (которые исчезают через 1 час). После окончания паники существо остается потрясенным в течение 10 минут за каждый уровень заклинателя, и оно автоматически снова паникует, если оно окажется в пределах вашей видимости в это время.\nЭти временные очки жизни складываются, если они исходят от разных существ.",
  "duration": "1 раунд/уровень",
  "kind": "spell",
  "nameEn": "Feast on Fear",
  "nameRu": "Пир на страхе",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Цели в панике, а вы получаете временные очки жизни.",
  "slug": "feastOnFear",
  "spellResistance": 1,
  "subSchool": "эмоции,страх,разум",
  "target": "одно или более живых существ (см. текст)"
});
