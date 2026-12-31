// Повреждение (Harm) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 7,
      "name": "Ведьма"
    },
    {
      "alias": "cleric",
      "level": 6,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 6,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 6,
      "name": "Инквизитор"
    },
    {
      "alias": "occultist",
      "level": 6,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 6,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 6,
      "name": "Оракул"
    },
    {
      "alias": "spiritualist",
      "level": 6,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 7,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж",
  "description": "Повреждение наносит существу удар негативной энергией, дающий 10 пунктов урона за единицу УЗ (до максимума в 150 пунктов на 15 уровне). Если существо успешно проходит испытание, повреждение наносит половину урона. Оно не может понизить ПЗ существа ниже 1. Для нежити повреждение работает как излечение.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Harm",
  "nameRu": "Повреждение",
  "range": "касание",
  "savingThrow": "Воли 1/2 урона; см. текст",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Наносит 10/УЗ урона.",
  "slug": "harm",
  "spellResistance": 1,
  "target": "существо (которого коснулись)"
});
