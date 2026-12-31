// Устойчивость К Стихии, Общая (Resist Energy, Communal) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 3,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 3,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 3,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 3,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 3,
      "name": "Инквизитор"
    },
    {
      "alias": "unchainedSummoner",
      "level": 3,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "occultist",
      "level": 3,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 3,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 3,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 3,
      "name": "Паладин"
    },
    {
      "alias": "summoner",
      "level": 3,
      "name": "Призыватель"
    },
    {
      "alias": "investigator",
      "level": 3,
      "name": "Следователь"
    },
    {
      "alias": "ranger",
      "level": 3,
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
  "components": "С, Ж, СФ",
  "description": "Это заклинание дает существу ограниченную защиту от урона одного из следующих типов, по вашему выбору: звук, кислота, огонь, холод или электричество.\nПерсонаж получает устойчивость 10 к соответствующему типу урона: это означает, что каждый раз, когда существо получает такой урон из обычного или магического источника, этот урон уменьшается на 10, прежде чем вычитаться из ПЗ существа. Устойчивость к стихиям увеличивается до 20 на 7 УЗ и до 30 на 11 УЗ. Заклинание также защищает снаряжение существа.\nУстойчивость к стихии ограждает только от урона и не защищает от иных побочных эффектов.\nУстойчивость к стихии не складывается с защитой от стихии. Если персонаж защищен обоими заклинаниями, то сначала срабатывает защита от стихии, ограждая от урона, пока это заклинание не исчерпается.\nВы делите продолжительность в 10-минутных интервалах между существами, которых коснулись.",
  "duration": "10 мин./1 УЗ",
  "kind": "spell",
  "nameEn": "Resist Energy, Communal",
  "nameRu": "Устойчивость К Стихии, Общая",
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
  "shortDescription": "Защищает от 10 (или более) пунктов урона при каждом повреждении определенным видом стихии существ, которых коснулись.",
  "slug": "resistEnergyCommunal",
  "spellResistance": 2,
  "target": "существо (которого коснулись)"
});
