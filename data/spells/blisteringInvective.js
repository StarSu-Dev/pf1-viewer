// Разъяренная Брань (Blistering Invective) — spells
addEntry("spells", {
  "area": "эманация радиусом 30 футов",
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
    },
    {
      "alias": "mesmerist",
      "level": 2,
      "name": "Гипнотизёр"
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
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    }
  ],
  "components": "С, Ж",
  "description": "Вы выпускаете оскорбительную тираду, настолько свирепую и скабрёзную, что враги, которые слышат ее, физически обжигаются вашей яростью. Когда вы разыгрываете это заклинание, сделайте проверку [[/skill/intimidate|Запугивания]], чтобы деморализовать каждого врага в радиусе 30 футов от вас. Враги, которые деморализованы таким образом, получают 1d10 пунктов урона от огня и должны преуспеть в испытании Реакции или загореться. Устойчивость к магии может нейтрализовать урон от огня, вызванный этим заклинанием, но не защищает существо от деморализующего эффекта.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Blistering Invective",
  "nameRu": "Разъяренная Брань",
  "range": "на себя",
  "savingThrow": "Реакция ослабляет, см. текст",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Сделайте проверку Запугивания против всех противников в пределах 30 футов; деморализованные также получают урон от огня.",
  "slug": "blisteringInvective",
  "spellResistance": 3,
  "subSchool": "огонь,язык"
});
