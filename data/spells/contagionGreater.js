// Болезнь, Высшая (Contagion, Greater) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 6,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 5,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 6,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 5,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 5,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 5,
      "name": "Жрец Войны"
    },
    {
      "alias": "omdura",
      "level": 5,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 5,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 5,
      "name": "Охотник"
    },
    {
      "alias": "sorcerer",
      "level": 6,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Заклинание заражает существо одной из следующих болезней: слепящий недуг, бубонная чума, горячечный кашель, заражение крови, проказа, воспаление мозга, красная ломота, трясучка или склизкая погибель. Болезнь начинается немедленно без инкубационного периода. Далее используйте указанные в описании болезни эффекты, частоту и сложности испытаний Стойкости. Жертва не может преодолеть болезнь без магии - количество требуемых успешных испытаний не излечивает болезнь. СЛ для исцеления болезни магией равна СЛ испытания +5.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Contagion, Greater",
  "nameRu": "Болезнь, Высшая",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Заразить субъект магической болезнью.",
  "slug": "contagionGreater",
  "spellResistance": 0,
  "subSchool": "болезнь,зло",
  "target": "одно живое существо"
});
