// Оружие трепета (Weapon of Awe) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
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
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 2,
      "name": "Паладин"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Оружие, превращённое этим заклинанием, вызывает у врагов страх и трепет. Оружие получает бонус +2 (сакральный) к проверкам урона, и если им наносят критический удар, цель этого удара становится потрясённой на 1 раунд (без испытаний). Это эффект ужаса, воздействующий на разум. Если применить это заклинание к дистанционному оружию, бонус получат боеприпасы. Оружие трепета нельзя применять к естественному оружию, но можно к безоружному удару.",
  "duration": "1 минута/1 УЗ",
  "kind": "spell",
  "nameEn": "Weapon of Awe",
  "nameRu": "Оружие трепета",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно, предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Оружие получает +2 к проверкам урона.",
  "slug": "weaponOfAwe",
  "spellResistance": 2,
  "target": "оружие (которого коснулись)"
});
