// Барьер для вредителей (Repel Vermin) — spells
addEntry("spells", {
  "area": "эманация радиусом 10 футов, с центром на вас",
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "bard",
      "level": 4,
      "name": "Бард"
    },
    {
      "alias": "druid",
      "level": 4,
      "name": "Друид"
    },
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
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "skald",
      "level": 4,
      "name": "Скальд"
    },
    {
      "alias": "ranger",
      "level": 3,
      "name": "Следопыт"
    },
    {
      "alias": "shaman",
      "level": 4,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Невидимый барьер вокруг вас не пропускает вредителей. Если их суммарное количество КЗ меньше одной трети вашего УЗ, то они не могут пройти сквозь барьер; если их суммарное количество КЗ равно одной трети вашего УЗ и более, то они могут пробиться, успешно пройдя испытание Воли.\nПри этом пересечение барьера наносит вредителям 2d6 урона и причиняет боль, которой такие существа обычно стараются избегать.",
  "duration": "10 мин./1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Repel Vermin",
  "nameRu": "Барьер для вредителей",
  "range": "10 футов",
  "savingThrow": "нет или испытание Воли отменяет; см. текст",
  "school": "Школа преграждения",
  "schoolAlias": "abjuration",
  "shortDescription": "Не позволяет насекомым, паукам и прочим вредителям подходить к вам ближе 10 футов.",
  "slug": "repelVermin",
  "spellResistance": 1
});
