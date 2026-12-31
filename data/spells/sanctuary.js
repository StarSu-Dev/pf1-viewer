// Убежище (Sanctuary) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "cleric",
      "level": 1,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 1,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 1,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 1,
      "name": "Оракул"
    },
    {
      "alias": "vampireHunter",
      "level": 1,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "spiritualist",
      "level": 1,
      "name": "Спиритуалист"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Любой противник, пытающийся напасть (в том числе при помощи заклинаний) на защищенное существо, должен пройти испытание Воли. При успехе убежище на него не действует; при провале он теряет текущее действие и не может далее нападать на это существо до конца действия заклинания. На тех, кто не нападает, убежище не влияет. Существо также не получает никакой защиты от заклинаний, действующих на область. Если оно само на кого-либо нападает, заклинание рассеивается, однако любые иные действия из убежища вполне допустимы.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Sanctuary",
  "nameRu": "Убежище",
  "range": "касание",
  "savingThrow": "Воли отменяет",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Не позволяет нападать ни вам, ни кому-то другому на вас.",
  "slug": "sanctuary",
  "spellResistance": 0,
  "target": "существо (которого коснулись)"
});
