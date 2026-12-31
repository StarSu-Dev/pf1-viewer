// Задержка болезни (Delay Disease) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
    },
    {
      "alias": "mesmerist",
      "level": 2,
      "name": "Гипнотизёр"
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
      "level": 2,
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
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    },
    {
      "alias": "ranger",
      "level": 2,
      "name": "Следопыт"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Цель становится временно невосприимчивой к болезням. Любая болезнь, которой он подвергается во время действия заклинания, не влияет на цель, пока время действия заклинания не истечет. Если цель в настоящее время заражена болезнью, вы должны сделать проверку уровня заклинателя против СЛ болезни, чтобы приостановить ее на время действия заклинания; в противном случае это заболевание поражает цель как обычно. Задержка болезни не излечивает того ущерба, который уже мог быть нанесен болезнью.",
  "duration": "1 день",
  "kind": "spell",
  "nameEn": "Delay Disease",
  "nameRu": "Задержка болезни",
  "races": [
    {
      "alias": "ratfolk",
      "name": "Крысолюд"
    }
  ],
  "range": "касание",
  "savingThrow": "Стойкости отменяет (безвредно)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Наделите цель временной невосприимчивостью к болезням.",
  "slug": "delayDisease",
  "spellResistance": 2,
  "subSchool": "лечение",
  "target": "существо (которого коснулись)"
});
