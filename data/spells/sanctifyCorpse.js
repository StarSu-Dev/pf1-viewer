// Освящение Трупа (Sanctify Corpse) — spells
addEntry("spells", {
  "area": "труп (которого коснулись)",
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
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
      "alias": "inquisitor",
      "level": 1,
      "name": "Инквизитор"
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
      "alias": "vampireHunter",
      "level": 1,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 1,
      "name": "Паладин"
    },
    {
      "alias": "spiritualist",
      "level": 1,
      "name": "Спиритуалист"
    }
  ],
  "components": "С, Ж, СФ, Р (щепотка серебряной пыли)",
  "description": "Это заклинание благословляет труп положительной энергией, предотвращая превращение его в нежить. Попытки поднять труп как нежить автоматически проваливаются. Если труп человека, убитого существом, которое создает нежить из своих убитых врагов (таких как [[/bestiary/beast/shadow|тень]], [[/bestiary/beast/vampire|вампир]] или [[/bestiary/beast/spectre|призрак]]), то эффект откладывается до конца этого заклинания. Можно защитить труп в течение длительного времени, читая это заклинание каждый день.\nОсвящение трупа может быть сделано постоянным заклинанием с помощью заклинания [[/spell/permanency|постоянства]] заклинателем 9-го круга или выше за стоимость 500 зм.",
  "duration": "24 часа",
  "kind": "spell",
  "nameEn": "Sanctify Corpse",
  "nameRu": "Освящение Трупа",
  "range": "касание",
  "savingThrow": "нет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Не дать трупу стать нежитью.",
  "slug": "sanctifyCorpse",
  "spellResistance": 0,
  "subSchool": "добро"
});
