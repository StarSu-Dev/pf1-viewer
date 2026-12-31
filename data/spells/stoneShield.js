// Каменный щит (Stone Shield) — spells
addEntry("spells", {
  "book": "Advanced Race Guide",
  "bookAbbreviation": "ARG",
  "bookAlias": "advancedRaceGuide",
  "bookOrder": 10,
  "castingTime": "1 прерывающее действие",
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
      "alias": "druid",
      "level": 1,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 1,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 1,
      "name": "Жрец Войны"
    },
    {
      "alias": "magus",
      "level": 2,
      "name": "Колдун"
    },
    {
      "alias": "bloodrager",
      "level": 1,
      "name": "Кровавая ярость"
    },
    {
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 1,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "summoner",
      "level": 1,
      "name": "Призыватель"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 1,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Каменная плита толщиной в 1 дюйм поднимается из-под земли, вставая между вами и выбранным вами противником. Каменный щит обеспечивает вам укрытие от этого врага до начала вашего следующего хода, предоставляя вам бонус +4 к классу брони и бонус +2 к испытаниям Реакции. Если атака противника промахивается по вам на 4 или меньше, вместо этого удар поражает щит. Каменный щит имеет твердость 8 и 15 ПЗ. Если щит разрушен, заклинание заканчивается, и щит рушится в ничто. Заклинания и эффекты, наносящие урон области, наносят урон щиту.\nВы не можете использовать это заклинание, если вы не примыкаете к большой площади земли или камня, такой как земля или стена. На 4-м уровне [[/class/archetype/monk/qinggongMonk|монах ци-гун]] может выбрать это заклинание в качестве силы ци, для активации которой необходимо 1 очко ци.",
  "duration": "1 раунд",
  "effect": "каменная стена, площадь которой составляет один 5 кв. футов",
  "kind": "spell",
  "nameEn": "Stone Shield",
  "nameRu": "Каменный щит",
  "races": [
    {
      "alias": "oread",
      "name": "Ореад"
    }
  ],
  "range": "0 футов",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Каменная плита поднимается из-под земли, вставая между вами и выбранным вами противником.",
  "slug": "stoneShield",
  "spellResistance": 0,
  "subSchool": "созидание,земля"
});
