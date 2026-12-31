// Нагноение (Fester) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "inquisitor",
      "level": 3,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 3,
      "name": "Омдура"
    },
    {
      "alias": "vampireHunter",
      "level": 3,
      "name": "Охотник на вампиров"
    }
  ],
  "components": "С, Ж, Р (гнилое мясо)",
  "description": "Некротическая энергия проникает в цель, блокируя лечебные способности. Цель получает УкМ, равную 12 + ваш УЗ, против эффектов, которые восстанавливают ПЗ или дают временные ПЗ. Кроме того, эффект от любого лечения, которое игнорирует УкМ (например, быстрое лечение, регенерация и некоторые заклинания), уменьшается вдвое. Если цель проходит испытание Стойкости, Нагноение длится только один раунд.",
  "duration": "1 раунд/уровень или 1 раунд; см. текст",
  "kind": "spell",
  "nameEn": "Fester",
  "nameRu": "Нагноение",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости частично",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Дает субъекту УкМ 12 + ваш уровень против целительных эффектов.",
  "slug": "fester",
  "spellResistance": 1,
  "target": "одно живое существо"
});
