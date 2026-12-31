// Кислотная стрела (Acid Arrow) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 2,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 2,
      "name": "Кровавая ярость"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж. Р (лист ревеня и желудок гадюки), Ф (дротик)",
  "description": "С вашей руки срывается стрела из кислоты; чтобы попасть ей в цель, совершите дистанционную атаку касанием. Стрела наносит цели 2d4 урона кислотой (без брызг). За каждые ваши 3 УЗ эта кислота продолжает действовать один дополнительный раунд, до максимума в 6 дополнительных раундов на 18 уровне. Каждый раунд она наносит еще 2d4 урона, если только не будет нейтрализована раньше.",
  "duration": "1 раунд + 1 раунд/3 УЗ.",
  "effect": "одна кислотная стрела",
  "kind": "spell",
  "nameEn": "Acid Arrow",
  "nameRu": "Кислотная стрела",
  "range": "дальняя (400 футов + 40 футов/1 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "schools": [
    {
      "alias": "earth",
      "name": "Школа земли",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingEarth",
      "name": "Школа земли",
      "type": "У-син"
    }
  ],
  "shortDescription": "Дистанционная атака касанием, 2d4 урона на 1 раунд + 1 раунд/З УЗ.",
  "slug": "acidArrow",
  "spellResistance": 0,
  "subSchool": "созидание,кислота"
});
