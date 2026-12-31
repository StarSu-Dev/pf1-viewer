// Смрад жертвы (Stench of Prey) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "druid",
      "level": 3,
      "name": "Друид"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "ranger",
      "level": 3,
      "name": "Следопыт"
    },
    {
      "alias": "shaman",
      "level": 3,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Цель источает сильный запах, который большинство хищников распознает как запах беспомощной добычи. Каждое из ближайших 1d4+1 хищных существ в пределах 30 футов должно преуспеть в испытании Воли или начать атаковать цель (животные со способностью [[/bestiary/appendix/universalMonsterRules?scroll=scent|нюх]] подвергаются эффекту, если находятся в пределах 60 футов). Если хищником является животное, дрессировщик может отозвать его от цели, используя команду [[/skill/handleAnimal|«Фу»]] или любой эффект, который приостанавливает или рассеивает эффекты эмоций или ярости.\nЭто заклинание не действует на конструкции, нежить или существ с неестественной аурой или эффектами, отталкивающими животных.",
  "duration": "1 минута/1 УЗ",
  "kind": "spell",
  "nameEn": "Stench of Prey",
  "nameRu": "Смрад жертвы",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "Стойкости отменяет (см. текст)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Хищные животные должны пройти испытание или атаковать цель.",
  "slug": "stenchOfPrey",
  "spellResistance": 1,
  "target": "одно существо (см. текст)"
});
