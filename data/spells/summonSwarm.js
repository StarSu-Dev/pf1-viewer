// Призыв стаи тварей (Summon Swarm) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 раунд",
  "classes": [
    {
      "alias": "arcanist",
      "level": 2,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 2,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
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
      "alias": "unchainedSummoner",
      "level": 2,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "hunter",
      "level": 2,
      "name": "Охотник"
    },
    {
      "alias": "summoner",
      "level": 2,
      "name": "Призыватель"
    },
    {
      "alias": "skald",
      "level": 2,
      "name": "Скальд"
    },
    {
      "alias": "sorcerer",
      "level": 2,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 2,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, Р/СФ (кусок красной ткани)",
  "description": "Вы призываете стаю тварей: [[/bestiary/beast/ratSwarm|крыс]], [[/bestiary/beast/spiderSwarm|пауков]] или [[/bestiary/beast/batSwarm|летучих мышей]] по своему выбору.\nСущества, составляющие стаю, кусают всех, кто оказывается в его пределах.\nВы можете призвать тварей прямо на клетки, уже занятые другими существами.\nЕсли в пределы стаи тварей никто не попал, она движется и бросается на ближайшее живое существо. Вы не можете управлять ее движением или назначать цели.",
  "duration": "концентрация + 2 раунда",
  "effect": "одна стая крыс, пауков или летучих мышей",
  "kind": "spell",
  "nameEn": "Summon Swarm",
  "nameRu": "Призыв стаи тварей",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Призывает стаю летучих мышей, пауков или крыс.",
  "slug": "summonSwarm",
  "spellResistance": 0,
  "subSchool": "призывание"
});
