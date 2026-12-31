// Героический Призыв (Heroic Invocation) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "10 минут",
  "classes": [
    {
      "alias": "arcanist",
      "level": 9,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 9,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 9,
      "name": "Волшебник"
    },
    {
      "alias": "sorcerer",
      "level": 9,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 9,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Используя миры древней силы, вы дарите героические способности всем существам, подверженным этому заклинанию. Они получают +4 бонус боевого духа на броски атаки и урона, получают 2d8 + 4 временных пунктов здоровья и становятся невосприимчивыми к эффектам страха и обольщения на время действия заклинания.\nПо окончании действия заклинания субъекты становятся утомленными.",
  "duration": "10 мин. /1 УЗ",
  "kind": "spell",
  "nameEn": "Heroic Invocation",
  "nameRu": "Героический Призыв",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Воля отменяет (безвредно)",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Дает ряду существ бонусы на атаки и урон, временные пункты здоровья и иммунитет к эффектам страха и обольщения.",
  "slug": "heroicInvocation",
  "spellResistance": 2,
  "subSchool": "принуждения,разум",
  "target": "одно или несколько существ, два из которых не могут быть на расстоянии более 30 футов"
});
