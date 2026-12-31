// Устойчивость к стихии (Resist Energy) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 2,
      "name": "Адепт"
    },
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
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
      "alias": "druid",
      "level": 2,
      "name": "Друид"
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
      "alias": "inquisitor",
      "level": 2,
      "name": "Инквизитор"
    },
    {
      "alias": "bloodrager",
      "level": 2,
      "name": "Кровавая ярость"
    },
    {
      "alias": "unchainedSummoner",
      "level": 2,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "occultist",
      "level": 2,
      "name": "Оккультист"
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
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 2,
      "name": "Паладин"
    },
    {
      "alias": "summoner",
      "level": 2,
      "name": "Призыватель"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    },
    {
      "alias": "ranger",
      "level": 1,
      "name": "Следопыт"
    },
    {
      "alias": "spiritualist",
      "level": 2,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 2,
      "name": "Шаман"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Это заклинание дает существу ограниченную защиту от урона одного из следующих типов, по вашему выбору: звук, кислота, огонь, холод или электричество.\nПерсонаж получает устойчивость 10 к соответствующему типу урона: это означает, что каждый раз, когда существо получает такой урон из обычного или магического источника, этот урон уменьшается на 10, прежде чем вычитаться из ПЗ существа. Устойчивость к стихиям увеличивается до 20 на 7 УЗ и до 30 на 11 УЗ. Заклинание также защищает снаряжение существа.\nУстойчивость к стихии ограждает только от урона и не защищает от иных побочных эффектов.\nУстойчивость к стихии не складывается с защитой от стихии. Если персонаж защищен обоими заклинаниями, то сначала срабатывает защита от стихии, ограждая от урона, пока это заклинание не исчерпается.",
  "duration": "10 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Resist Energy",
  "nameRu": "Устойчивость к стихии",
  "range": "касание",
  "savingThrow": "Стойкости отменяет (безвредно)",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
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
  "shortDescription": "Защищает от 10 (или более) пунктов урона при каждом повреждении определенным видом стихии.",
  "slug": "resistEnergy",
  "spellResistance": 2,
  "target": "существо (которого коснулись)"
});
