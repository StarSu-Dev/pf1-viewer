// Удар лозой (Vine Strike) — spells
addEntry("spells", {
  "book": "Ultimate Wilderness",
  "bookAbbreviation": "UW",
  "bookAlias": "ultimateWilderness",
  "bookOrder": 100,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "antipaladin",
      "level": 2,
      "name": "Антипаладин"
    },
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 2,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 2,
      "name": "Друид"
    },
    {
      "alias": "bloodrager",
      "level": 2,
      "name": "Кровавая ярость"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    },
    {
      "alias": "ranger",
      "level": 2,
      "name": "Следопыт"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Из вашего тела вырываются щетинки, застревающие в противнике и распускающиеся в запутанные лозы, пока вы бьете цель. Пока вы находитесь под эффектом заклинания, 1 из ваших естественных атак или 1 безоружный удар наносят дополнительно 1d6 урона, и каждое существо, пораженное этой естественной атакой или безоружным ударом должно пройти испытание Реакции или будет опутано на время действия заклинания; при успешном прохождении испытания Реакции, существо получает невосприимчивость к эффекту опутывания на 1 раунд. Существа, опутанные с помощью этого заклинания могут использовать основное действие, что бы убрать лозы, но могут быть опутанным последующими атаками.",
  "duration": "1 мин./1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Vine Strike",
  "nameRu": "Удар лозой",
  "range": "на себя",
  "savingThrow": "Реакции отменяет (см. текст)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Усильте одну из ваших естественных или безоружных атак колючей лозой.",
  "slug": "vineStrike",
  "spellResistance": 1,
  "subSchool": "созидание",
  "target": "вы сами"
});
