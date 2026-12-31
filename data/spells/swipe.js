// Кража (Swipe) — spells
addEntry("spells", {
  "book": "Rise of the Runelords",
  "bookAbbreviation": "RR",
  "bookAlias": "riseOfTheRunelords",
  "bookOrder": 30,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Указав пальцем в нужном направлении и заявив о праве собственности, вы пытаетесь магически отнять у противника предмет, который тот держит в руке, и призвать его себе в руку. Чтобы потребовать предмет из руки противника, вы должны сделать проверку МБМ; у этой проверки бонус, равный вашему уровню заклинателя + модификатор вашего [[/ability/intelligence|Интеллекта]], [[/ability/wisdom|Мудрости]] или [[/ability/charisma|Харизмы]] (смотря что выше). Если вы проваливаете проверку, цель продолжает держать предмет в руках и заклинание не срабатывает. Если проверка успешна, предмет тепепортируется в вашу свободную руку или опускается к вашим ногам.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Swipe",
  "nameRu": "Кража",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Телепортация предмета из руки противника.",
  "slug": "swipe",
  "spellResistance": 0,
  "subSchool": "телепортация",
  "target": "1 предмет в руках"
});
