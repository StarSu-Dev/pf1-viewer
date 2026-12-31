// Непоколебимый холод (Unshakable chill) — spells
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
      "alias": "druid",
      "level": 2,
      "name": "Друид"
    },
    {
      "alias": "bloodrager",
      "level": 2,
      "name": "Кровавая ярость"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р",
  "description": "Цель наполняется непоколебимым холодом на время действия заклинания и страдает от последствий сильного холода.\nЭффекты сильного холода: если первоначальное испытание провалено, цель получает 1d6 несмертельного урона от холода и должна проходить испытание каждые 10 минут (используя СЛ сильного холода вместо СЛ этого заклинания) или получать дополнительный урон.",
  "duration": "10 минут/уровень",
  "kind": "spell",
  "nameEn": "Unshakable chill",
  "nameRu": "Непоколебимый холод",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости отменяет; см. текст",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Цель поражена сильным холодом.",
  "slug": "unshakableChill",
  "spellResistance": 1,
  "subSchool": "холод",
  "target": "одно существо"
});
