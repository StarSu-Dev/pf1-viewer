// Сразить живого (Slay Living) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 4,
      "name": "Антипаладин"
    },
    {
      "alias": "witch",
      "level": 6,
      "name": "Ведьма"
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
      "alias": "spiritualist",
      "level": 5,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 6,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Под действием этого заклинания ваша рука загорается зловещим темным пламенем, способным убить живое существо. Вам надо предпринять успешную атаку касанием в ближнем бою. Цель получает 12d6 урона + 1 за единицу УЗ. Если она успешно проходит испытание Стойкости, то получает 3d6 урона + 1 пункт за единицу УЗ (этого урона тоже может оказаться достаточно, чтобы умереть).",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Slay Living",
  "nameRu": "Сразить живого",
  "range": "касание",
  "savingThrow": "Стойкости ослабляет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Касание наносит урон 12d6 + 1 за уровень.",
  "slug": "slayLiving",
  "spellResistance": 1,
  "subSchool": "смерть",
  "target": "одно живое существо (которого коснулись)"
});
