// Удар молнии (Lightning Bolt) — spells
addEntry("spells", {
  "area": "линия 120 футов",
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 3,
      "name": "Адепт"
    },
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 3,
      "name": "Ведьма"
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
      "level": 3,
      "name": "Оккультист"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (мех и стеклянная палочка)",
  "description": "Вы выпускаете с кончиков пальцев молнию, наносящую 1d6 урона электричеством за УЗ (максимум 10d6) всем на своем пути. Удар молнии поджигает все, что горит, повреждая предметы. Он может плавить металлы с низкой температурой плавления, вроде свинца, меди, золота, серебра или бронзы.\nЕсли нанесенный урон разрушает препятствие, молния летит дальше, пока хватает дистанции; если нет, препятствие ограничивает ее дистанцию, как в случае с другими эффектами заклинаний.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Lightning Bolt",
  "nameRu": "Удар молнии",
  "range": "120 футов",
  "savingThrow": "Реакции 1/2 урона",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "schools": [
    {
      "alias": "air",
      "name": "Школа воздуха",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingMetal",
      "name": "Школа металла",
      "type": "У-син"
    }
  ],
  "shortDescription": "Наносит 1d6/УЗ урона электричеством.",
  "slug": "lightningBolt",
  "spellResistance": 1,
  "subSchool": "электричество"
});
