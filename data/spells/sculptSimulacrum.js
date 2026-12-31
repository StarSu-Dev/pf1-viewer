// Слепить Симулякр (Sculpt Simulacrum) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы создаете косметические изменения в симулякре, похожие на [[/spell/disguiseSelf|изменение облика]], за исключением того, что изменения являются физическими, а не иллюзорными. Это не меняет никаких способностей симулякра.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Sculpt Simulacrum",
  "nameRu": "Слепить Симулякр",
  "range": "касание",
  "savingThrow": "Стойкость отменяет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Измените внешний вид симулякра.",
  "slug": "sculptSimulacrum",
  "spellResistance": 1,
  "target": "симулякр (которого коснулись)"
});
