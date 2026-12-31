// Наследственная регрессия (Ancestral Regression) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 2,
      "name": "Алхимик"
    },
    {
      "alias": "antipaladin",
      "level": 3,
      "name": "Антипаладин"
    },
    {
      "alias": "arcanist",
      "level": 3,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 3,
      "name": "Волшебник"
    },
    {
      "alias": "cleric",
      "level": 2,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 2,
      "name": "Жрец Войны"
    },
    {
      "alias": "omdura",
      "level": 2,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 2,
      "name": "Оракул"
    },
    {
      "alias": "investigator",
      "level": 2,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 3,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 2,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Целевой [[/race/drow|дроу]] превращается внешне в [[/race/elf|эльфа]]. [[/race/drow|Дроу]] теряет свои штрихи народа Ночное зрение и Световая слепота, а вместо них получает штрих народа Сумеречное зрение. Трансформация не влияет на мировоззрение и личность [[/race/drow|дроу]], но заклинание скрывает его мировоззрение как заклинание [[/spell/undetectableAlignment|скрытое мировоззрение]]. Заклинание дает цели бонус +10 к проверкам [[/skill/disguise|Маскировки]], чтобы сойти за [[/race/elf|эльфа]], хотя он кажется эльфийским аналогом самого себя и может быть признан таковым другими [[/race/drow|дроу]], которые его знают.",
  "duration": "24 часа (П)",
  "kind": "spell",
  "nameEn": "Ancestral Regression",
  "nameRu": "Наследственная регрессия",
  "races": [
    {
      "alias": "drow",
      "name": "Дроу"
    }
  ],
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Измените внешность дроу в эльфа.",
  "slug": "ancestralRegression",
  "spellResistance": 2,
  "subSchool": "полиморф",
  "target": "доброволец-дроу (которого коснулись)"
});
