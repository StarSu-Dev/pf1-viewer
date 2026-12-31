// Неясный яд (Obscure Poison) — spells
addEntry("spells", {
  "book": "Ultimate Intrigue",
  "bookAbbreviation": "UI",
  "bookAlias": "ultimateIntrigue",
  "bookOrder": 100,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 1,
      "name": "Алхимик"
    },
    {
      "alias": "antipaladin",
      "level": 1,
      "name": "Антипаладин"
    },
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 1,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "mesmerist",
      "level": 1,
      "name": "Гипнотизёр"
    },
    {
      "alias": "druid",
      "level": 1,
      "name": "Друид"
    },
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
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "skald",
      "level": 1,
      "name": "Скальд"
    },
    {
      "alias": "investigator",
      "level": 1,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "Ж, Р (травы, использумые в антитоксинах, стоимостью 10 зм)",
  "description": "Яд, к которому применено данное заклинание, труднее обнаружить или опознать. [[/spell/detectPoison|Обнаружение ядов]] или подобные эффекты обнаруживают неясный яд только при успешной проверке уровня заклинателя со СЛ, равной 15 + ваш уровень заклинателя (бросок производится ведущим скрытно). Даже если яд был обнаружен, СЛ проверки [[/skill/craft|Ремесла]] (алхимия) или [[/ability/wisdom|Мудрости]] для того, что бы его опознать, увеличивается на 10.\nЕсли применяется к ядовитому существу, неясный яд скрывает все естественные яды существа таким же образом.",
  "duration": "1 час/УЗ",
  "kind": "spell",
  "nameEn": "Obscure Poison",
  "nameRu": "Неясный яд",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Затрудните обнаружение яда или ядовитого существа.",
  "slug": "obscurePoison",
  "spellResistance": 0,
  "target": "одна порция яда или одно ядовитое существо (которого коснулись)"
});
