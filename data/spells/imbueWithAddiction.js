// Вызвать зависимость (Imbue With Addiction) — spells
addEntry("spells", {
  "book": "Black Markets",
  "bookAbbreviation": "BM",
  "bookAlias": "blackMarkets",
  "bookOrder": 1000,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 3,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 3,
      "name": "Гипнотизёр"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р (порция вызывающего привыкание наркотика или вещества)",
  "description": "Цель моментально становится зависимой от наркотика, использованного в качестве реагента для этого заклинания. Если цель уже была когда-либо зависима от этого наркотика в течении жизни, она получает штраф -4 к испытанию против него.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Imbue With Addiction",
  "nameRu": "Вызвать зависимость",
  "range": "касание",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Цель моментально становится зависимой от наркотика.",
  "slug": "imbueWithAddiction",
  "spellResistance": 1,
  "target": "одно живое существо"
});
