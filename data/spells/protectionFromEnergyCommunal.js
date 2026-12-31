// Защита От Стихии, Общая (Protection From Energy, Communal) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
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
      "alias": "druid",
      "level": 4,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 4,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 4,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 4,
      "name": "Инквизитор"
    },
    {
      "alias": "unchainedSummoner",
      "level": 4,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "omdura",
      "level": 4,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 4,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "summoner",
      "level": 4,
      "name": "Призыватель"
    },
    {
      "alias": "ranger",
      "level": 3,
      "name": "Следопыт"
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
  "components": "С, Ж, СФ",
  "description": "Защита от стихии дает временную невосприимчивость к выбранному вами типу воздействия: кислоте, холоду, электричеству, огню или звуку.\nЗащита от стихии не складывается с эффектами устойчивости к стихии. Если на существо наложена и защита от стихии, и устойчивость к стихии, то защита обычным образом ограждает от урона, пока не исчерпается.\nВы делите продолжительность в 10-минутных интервалах между существами, которых коснулись. Как только заклинание поглощает 12 пунктов энергетического урона за уровень заклинателя (максимум 120 очков) для существа, эффекты заклинания заканчиваются для этого существа.",
  "duration": "10 мин./1 УЗ или пока не будет исчерпана",
  "kind": "spell",
  "nameEn": "Protection From Energy, Communal",
  "nameRu": "Защита От Стихии, Общая",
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
  "shortDescription": "Поглощает 12/УЗ пунктов урона от одной стихии у существ, которых коснулись.",
  "slug": "protectionFromEnergyCommunal",
  "spellResistance": 2,
  "target": "существо (которого коснулись)"
});
