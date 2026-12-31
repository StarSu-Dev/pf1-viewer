// Погребальный звон (Death Knell) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 1,
      "name": "Антипаладин"
    },
    {
      "alias": "witch",
      "level": 2,
      "name": "Ведьма"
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
      "alias": "inquisitor",
      "level": 2,
      "name": "Инквизитор"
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
      "alias": "vampireHunter",
      "level": 2,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "spiritualist",
      "level": 2,
      "name": "Спиритуалист"
    }
  ],
  "components": "С, Ж",
  "description": "Вы собираете остатки жизни умирающего и используете их для обретения силы. При сотворении заклинания вы касаетесь живого существа, имеющего в этот момент -1 или меньше ПЗ. Если существо проваливает испытание Воли, то оно умирает, а вы получаете 1d8 временных ПЗ и +2 (усиление) к Силе. Кроме того, ваш УЗ увеличивается на 1, что влияет на все параметры, определяемые УЗ, но не дает вам доступа к новым заклинаниям. Эффект длится 10 минут за каждую КЗ умершего существа.",
  "duration": "мгновенное/10 минут за КЗ существа; см. текст",
  "kind": "spell",
  "nameEn": "Death Knell",
  "nameRu": "Погребальный звон",
  "range": "касание",
  "savingThrow": "Воли отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Добивает умирающего, давая вам 1d8 временных ПЗ, +2 к Сил и +1 УЗ.",
  "slug": "deathKnell",
  "spellResistance": 1,
  "subSchool": "смерть,зло",
  "target": "одно живое существо (которого коснулись)"
});
