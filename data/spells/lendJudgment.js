// Вынесение приговора (Lend Judgment) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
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
      "alias": "vampireHunter",
      "level": 1,
      "name": "Охотник на вампиров"
    }
  ],
  "components": "С, СФ",
  "description": "Вы создаете канал божественного знания и возмущения между вами и союзником. Этот союзник получает преимущество одного из ваших активных приговоров (как и вы). Если вы не можете использовать приговор (например, если вы не участвуете в бою, испуганы или без сознанием и т. д.) или изменяете приговор, союзник теряет преимущество приговора. Если у вас есть несколько активных приговоров, союзник получает только один, выбранный, когда вы читаете это заклинание.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Lend Judgment",
  "nameRu": "Вынесение приговора",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа прорицания",
  "schoolAlias": "divination",
  "shortDescription": "Союзник получает преимущество одного приговора.",
  "slug": "lendJudgment",
  "spellResistance": 2,
  "target": "один союзник"
});
