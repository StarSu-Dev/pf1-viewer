// Дыхание дракона (Dragon's Breath) — spells
addEntry("spells", {
  "area": "взрыв в форме конуса или линия",
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 4,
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
      "alias": "magus",
      "level": 4,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 4,
      "name": "Кровавая ярость"
    },
    {
      "alias": "investigator",
      "level": 4,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (a dragon scale)",
  "description": "Вы выдыхаете волну энергии. Существа в пораженной области получают 1d6 пунктов стихийного урона за уровень заклинателя (максимум 12d6). Успешное испытание Реакции нменьшает урон наполовину. Эффект заклинания и тип энергии зависят от типа используемой драконьей чешуи:\n**Черный дракон:** 60-футовая линия кислоты.\n**Синий или бронзовый дракон:** 60-футовая линия электричества.\n**Зеленый дракон:** 30-футовый конус кислоты.\n**Золотой или красный дракон:** 30-футовый конус огня.\n**Серебряный или белый дракон:** 30-футовый конус холода.\n**Латунный дракон:** 60-футовая линия огня.\n**Медный дракон:** 60-футовая линия кислоты.\nКогда вы применяете это заклинание, оно приобретает соответствующий тип.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Dragon's Breath",
  "nameRu": "Дыхание дракона",
  "range": "30 футов или 60 футов",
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
      "alias": "earth",
      "name": "Школа земли",
      "type": "Элементальные"
    },
    {
      "alias": "fire",
      "name": "Школа огня",
      "type": "Элементальные"
    },
    {
      "alias": "water",
      "name": "Школа воды",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingEarth",
      "name": "Школа земли",
      "type": "У-син"
    },
    {
      "alias": "wuXingFire",
      "name": "Школа огня",
      "type": "У-син"
    },
    {
      "alias": "wuXingWater",
      "name": "Школа воды",
      "type": "У-син"
    }
  ],
  "shortDescription": "Дает вам дыхания дракона.",
  "slug": "dragonBreath",
  "spellResistance": 1
});
