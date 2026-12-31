// Чистый Ветер (Scouring Winds) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 7,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 7,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 7,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 7,
      "name": "Друид"
    },
    {
      "alias": "sorcerer",
      "level": 7,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание порождает бурю из жгучего песка, которая блокирует все видение. Вы можете перемещать шторм до 30 футов каждый раунд как действие перемещения.\nЛюбое существо в области получает 3d6 очков колющего урона каждый раунд. Область считается ураганом.\nЕсли существо с устойчивостью к магии успешно сопротивляется этому заклинанию, оно не подвержено влиянию ветра и песка, но все еще не может видеть внутри области заклинания.",
  "duration": "1 раунд/1 УЗ (П)",
  "effect": "песчаная буря в радиусе 20 футов, высотой 20 футов",
  "kind": "spell",
  "nameEn": "Scouring Winds",
  "nameRu": "Чистый Ветер",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "нет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "schools": [
    {
      "alias": "wuXingWood",
      "name": "Школа дерева",
      "type": "У-син"
    }
  ],
  "shortDescription": "Ветры блокируют видение и наносят 3d6 урона.",
  "slug": "scouringWinds",
  "spellResistance": 1,
  "subSchool": "воздух,земля"
});
