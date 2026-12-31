// Щит энтропии (Entropic Shield) — spells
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
      "alias": "psychic",
      "level": 1,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вокруг вас образуется магическое поле, сияющее радужными цветами. Оно отражает подлетающие к вам стрелы, лучи и иные дистанционные атаки. Каждая такая атака, требующая проверки попадания, получает вероятность промаха 20% (плохая видимость). Этот щит не защищает ни от каких иных форм нападения.",
  "duration": "1 мин./1 У3 (П)",
  "kind": "spell",
  "nameEn": "Entropic Shield",
  "nameRu": "Щит энтропии",
  "range": "на себя",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Когда цель этого заклинания атакуют дистанционно, удар промахивается с вероятностью 20%.",
  "slug": "entropicShield",
  "spellResistance": 3,
  "target": "вы сами"
});
