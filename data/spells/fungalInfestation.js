// Грибковое Заражение (Fungal Infestation) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "druid",
      "level": 3,
      "name": "Друид"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    }
  ],
  "components": "С, Ж",
  "description": "Вы покрываете цель некротическим грибком, который делает ее кожу мягкой и хрупкой. Бородавки, стригущий лишай и другие отвратительные грибковые отростки прорастают из его кожи. Цель получает 1d3 пунктов урона [[/ability/charisma|Харизмы]]. Любая физическая атака против цели автоматически добавляет 1d6 пунктов урона с кровотечением.",
  "duration": "1d3 дней",
  "kind": "spell",
  "nameEn": "Fungal Infestation",
  "nameRu": "Грибковое Заражение",
  "range": "касание",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Цель получает кровотечение от атак.",
  "slug": "fungalInfestation",
  "spellResistance": 1,
  "subSchool": "болезнь",
  "target": "существо (которого коснулись)"
});
