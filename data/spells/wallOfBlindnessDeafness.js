// Стена слепоты/глухоты (Wall of Blindness/Deafness) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 4,
      "name": "Бард"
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
      "alias": "cleric",
      "level": 5,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 5,
      "name": "Жрец Войны"
    },
    {
      "alias": "omdura",
      "level": 5,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 5,
      "name": "Оракул"
    },
    {
      "alias": "skald",
      "level": 4,
      "name": "Скальд"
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
  "description": "Вы создаете полупрозрачную стену энергии, внутри которой видны нечеткие изображения лиц с зашитыми глазами или ушами. Когда вы создаете стену, решите, будет она ослеплять или оглушать. Любое существо, проходящее сквозь стену, должно пройти испытание, иначе оно навсегда ослепнет или оглохнет (как [[/spell/blindnessDeafness|слепота/глухота]]).\nСтена должна быть вертикальной и либо прямоугольной, либо кольцевой. Она не должна касаться земли. Стена должна быть непрерывной и не прерываться при формировании. Если ее поверхность разбита каким-либо объектом или существом, когда она наложена, заклинание терпит неудачу.",
  "duration": "концентрация + 1 раунд/УЗ",
  "effect": "полупрозрачная стена длиной 20 футов/УЗ или полупрозрачное кольцо радиусом до 5 футов/2 УЗ; любая из форм высотой 20 футов",
  "kind": "spell",
  "nameEn": "Wall of Blindness/Deafness",
  "nameRu": "Стена слепоты/глухоты",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Существа, проходящие сквозь полупрозрачную стену, слепнут или глохнут.",
  "slug": "wallOfBlindnessDeafness",
  "spellResistance": 1
});
