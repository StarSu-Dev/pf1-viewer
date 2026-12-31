// Метка, Высшая (Brand, Greater) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 раунд",
  "classes": [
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
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Высшая Метка выгравирует на существе несмываемую руну или слово не более 6 символов, нанося 1d6 пункт урона и не может быть удалена, даже временно. Метка может быть размещена на любой открытой части существа, обычно на голове или предплечье. Кроме того, Высшая Метка ярко светит, как факел, когда она находится в пределах 30 футов от видимого символа вашей веры. Пока Метка пылает, получатель Дезориентирован.\nПодобно эффекту [[/spell/bestowCurse|проклятия]], Высшая Метка не может быть развеяна, но она может быть удалена любым способом, который устраняет [[/spell/markOfJustice|Метку Справедливости]].",
  "duration": "постоянное",
  "kind": "spell",
  "nameEn": "Brand, Greater",
  "nameRu": "Метка, Высшая",
  "range": "касание",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Создает постоянную метку на целевом существе, которая светится рядом с вашим священным символом.",
  "slug": "brandGreater",
  "spellResistance": 1,
  "target": "существо (которого коснулись)"
});
