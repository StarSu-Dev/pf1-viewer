// Кипящая Кровь (Boiling Blood) — spells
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
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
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
      "alias": "bloodrager",
      "level": 2,
      "name": "Кровавая ярость"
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
  "description": "Кровь выбранных существ начинает кипеть. Если цели не удается пройти испытание, она получает 1 очко урона от огня за раунд. Это заклинание не имеет эффекта на существ, у которых нет крови.\nЕсли цель имеет подтип орка, она не получает урон от огня и вместо этого получает +2 бонус боевого духа к [[/ability/strength|Силе]].",
  "duration": "концентрация + 1 раунд/1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Boiling Blood",
  "nameRu": "Кипящая Кровь",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "Стойкость отменяет (см. текст)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Цели получают урон от огня; орки получают +2 Силы.",
  "slug": "boilingBlood",
  "spellResistance": 1,
  "target": "одно существо за три уровня, все в пределах 30 футов друг от друга"
});
