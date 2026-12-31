// Универсальное Оружие (Versatile Weapon) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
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
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "ranger",
      "level": 2,
      "name": "Следопыт"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 3,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (железные опилки)",
  "description": "Вы трансформируете физический состав оружия по своему желанию.\nЭто заклинание действует подобно заклинанию [[/spell/magicWeaponGreater|Высшее Волшебное Оружие]], за исключением того, что оно тонко изменяет физические свойства оружия, позволяя ему обходить уменьшение урона одного из следующих типов: дробящее, холодное железо, колющее, серебро или режущее. Преображенное оружие по-прежнему наносит урон своего обычного типа, а его твердость и очки жизни остаются неизменными. Это заклинание может быть наложено на естественное оружие или удар без оружия.",
  "duration": "1 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Versatile Weapon",
  "nameRu": "Универсальное Оружие",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воли отменяет (безвредно, предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "schools": [
    {
      "alias": "wuXingMetal",
      "name": "Школа металла",
      "type": "У-син"
    }
  ],
  "shortDescription": "Оружие обходит некоторые СУ.",
  "slug": "versatileWeapon",
  "spellResistance": 2,
  "target": "одно оружие или 50 снарядов, все из которых должны быть вместе во время применения"
});
