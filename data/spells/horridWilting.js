// Жуткое иссушение (Horrid Wilting) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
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
  "components": "С, Ж, Р/СФ (кусок губки)",
  "description": "Это заклинание испаряет влагу из живых существ, отчего их тела ссыхаются и превращаются в прах. Оно наносит 1d6 урона за единицу вашего УЗ (максимум 20d6). Заклинание особенно опасно для элементалей воды и растений, которые получают вместо этого 1d8 урона за единицу вашего УЗ (максимум 20d8).",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Horrid Wilting",
  "nameRu": "Жуткое иссушение",
  "range": "дальняя (400 футов + 40 футов/1 УЗ)",
  "savingThrow": "Стойкости 1/2 урона",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "schools": [
    {
      "alias": "water",
      "name": "Школа воды",
      "type": "Элементальные"
    },
    {
      "alias": "wuXingWater",
      "name": "Школа воды",
      "type": "У-син"
    }
  ],
  "shortDescription": "Наносит 1d6 урона/УЗ существам в пределах 60 футов друг от друга.",
  "slug": "horridWilting",
  "spellResistance": 1,
  "target": "живые существа на расстоянии не более 60 футов друг от друга"
});
