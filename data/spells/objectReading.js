// Чтение объекта (Object Reading) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "mesmerist",
      "level": 2,
      "name": "Гипнотизёр"
    },
    {
      "alias": "medium",
      "level": 1,
      "name": "Медиум"
    },
    {
      "alias": "occultist",
      "level": 1,
      "name": "Оккультист"
    },
    {
      "alias": "spiritualist",
      "level": 2,
      "name": "Спиритуалист"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы читаете экстрасенсорные впечатления, оставленные на объекте эмоционально или экстрасенсорно заряженными событиями в истории предмета, или информацию, запечатленную заклинаниями [[/spell/chargeObject|заряд объекта]] или [[/spell/implantFalseReading|внедрение ложного толкования]]. Это заклинание возвращает ту же информацию, что и разблокировка оккультного умения психометрии, но дает 1 часть информации при использовании и требует 1 раунд концентрации на каждую дополнительную часть информации вместо 1 минуты. Вы все равно должны попытаться пройти проверку [[/skill/appraise|Оценки]], чтобы узнать, сколько информации вы получили. Вы получаете +10 бонус компетентности к проверке.",
  "duration": "концентрация, до 1 раунда/УЗ (П)",
  "kind": "spell",
  "nameEn": "Object Reading",
  "nameRu": "Чтение объекта",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа прорицания",
  "schoolAlias": "divination",
  "shortDescription": "Прочитайте экстрасенсорные впечатления, оставленные на объекте.",
  "slug": "objectReading",
  "spellResistance": 0,
  "target": "один предмет (которого коснулись)"
});
