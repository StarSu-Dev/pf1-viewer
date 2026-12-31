// Исцеляющее тепло (Healing Warmth) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 4,
      "name": "Алхимик"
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
      "level": 4,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "investigator",
      "level": 4,
      "name": "Следователь"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание дает вам временную невосприимчивость к урону от огня как при [[/spell/protectionFromEnergy|защите от стихии]]. Когда заклинание поглощает 12 единиц огненного урона за уровень заклинателя (до максимума 120 единиц на 10-м уровне), оно разряжается.\nВ качестве основного действия вы можете пожертвовать 12 единиц оставшегося поглощения энергии от заклинания, чтобы излечить существо, которого коснулись, на 1d8 единиц повреждения. Исцеление существа провоцирует внеочередную атаку.",
  "duration": "1 минута/УЗ",
  "kind": "spell",
  "nameEn": "Healing Warmth",
  "nameRu": "Исцеляющее тепло",
  "races": [
    {
      "alias": "ifrit",
      "name": "Африт"
    }
  ],
  "range": "на себя",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Получите невосприимчивость к огню, которую можно использовать для лечения.",
  "slug": "healingWarmth",
  "spellResistance": 3,
  "target": "вы сами"
});
