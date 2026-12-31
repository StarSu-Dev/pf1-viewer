// Божественная мощь (Divine Power) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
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
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "shaman",
      "level": 4,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Обращаясь к мощи своего божества-покровителя, вы увеличиваете свою боевую силу и умение, получая +1 (удача) ко всем атакам, урону, наносимому оружием, проверкам Силы и навыкам, связанным с Силой, за каждые 3 УЗ (максимум +6). Вы также получаете один временный П3 за единицу вашего УЗ. Если вы совершаете полную атаку, то можете предпринять одну дополнительную атаку с полным БМА и всеми соответствующими модификаторами. Эта дополнительная атака не добавляется к дополнительным атакам от иных аналогичных источников, вроде заклинания ускорение или быстрого оружия.",
  "duration": "1 раунд/1 УЗ",
  "kind": "spell",
  "nameEn": "Divine Power",
  "nameRu": "Божественная мощь",
  "range": "на себя",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Дает бонус к атакам и +1 ПЗ/УЗ.",
  "slug": "divinePower",
  "spellResistance": 3,
  "target": "вы сами"
});
