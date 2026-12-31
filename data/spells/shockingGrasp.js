// Шоковое прикосновение (Shocking Grasp) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 1,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 1,
      "name": "Кровавая ярость"
    },
    {
      "alias": "occultist",
      "level": 1,
      "name": "Оккультист"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Вы совершаете атаку касанием в ближнем бою и в случае успеха наносите 1d6 урона электричеством за единицу УЗ (максимум 5d6). Вы получаете +3 к этой атаке, если противник носит металлические доспехи или оружие либо состоит из металла.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Shocking Grasp",
  "nameRu": "Шоковое прикосновение",
  "range": "касание",
  "savingThrow": "нет",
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
  "shortDescription": "Прикосновение наносит 1d6/УЗ урона электричеством (до 5d6).",
  "slug": "shockingGrasp",
  "spellResistance": 1,
  "subSchool": "электричество",
  "target": "существо или предмет (которого коснулись)"
});
