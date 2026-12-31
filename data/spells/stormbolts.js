// Удар бури (Stormbolts) — spells
addEntry("spells", {
  "area": "облако радиусом 30 футов с центром на вас",
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 8,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 8,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 8,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 8,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 8,
      "name": "Жрец"
    },
    {
      "alias": "oracle",
      "level": 8,
      "name": "Оракул"
    },
    {
      "alias": "sorcerer",
      "level": 8,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 8,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, Р/СФ (медный стержень)",
  "description": "Когда вы произносите это заклинание, из вашего тела разлетаются молнии во всех направлениях. Молнии не наносят вреда естественной растительности или существам в области, которым вы не хотите причинить урон. Любые другие существа в области получают 1d8 урона электричеством за УЗ (максимум 20d8) и оглушаются на 1 раунд. Успешное испытание уменьшает урон вдвое и сводит на нет эффект оглушения.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Stormbolts",
  "nameRu": "Удар бури",
  "range": "30 футов",
  "savingThrow": "Стойкости частично",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "schools": [
    {
      "alias": "air",
      "name": "Школа воздуха",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingMetal",
      "name": "Школа металла",
      "type": "У-син"
    }
  ],
  "shortDescription": "1d8 урона/уровень (максимум 20d8) по целям.",
  "slug": "stormbolts",
  "spellResistance": 1,
  "subSchool": "электричество"
});
