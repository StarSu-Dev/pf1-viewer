// Призыв меньшего монстра (Summon Minor Monster) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 раунд",
  "classes": [
    {
      "alias": "antipaladin",
      "level": 1,
      "name": "Антипаладин"
    },
    {
      "alias": "arcanist",
      "level": 1,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 1,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 1,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 1,
      "name": "Волшебник"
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
      "alias": "medium",
      "level": 1,
      "name": "Медиум"
    },
    {
      "alias": "unchainedSummoner",
      "level": 1,
      "name": "Нескованный призыватель"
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
      "alias": "summoner",
      "level": 1,
      "name": "Призыватель"
    },
    {
      "alias": "skald",
      "level": 1,
      "name": "Скальд"
    },
    {
      "alias": "sorcerer",
      "level": 1,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 1,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Ф/СФ (крошечная сумка и маленькая свеча)",
  "description": "Это заклинание позволяет призвать 1d3 Маленьких или более мелких животных, таких как [[/bestiary/beast/bat|летучие мыши]], [[/bestiary/beast/lizard|ящерицы]], [[/bestiary/beast/monkey|обезьяны]], [[/bestiary/beast/rat|крысы]], [[/bestiary/beast/raven|вороны]], [[/bestiary/beast/toad|жабы]] или [[/bestiary/beast/weasel|ласки]]. Все призванные животные должны быть однотипными существами. Они появляются там, где вы укажете, и немедленно начинают действовать в ваш ход: нападают на ваших противников как умеют.\nЕсли вы способны с ними общаться, то можете приказать не драться, драться с определенным противником или производить иные действия. При каждом сотворении заклинания вы сами выбираете, кого из списка призывать.\nПризванное существо не может призывать других, а также пользоваться средствами для телепортации или путешествия между планами. Нельзя призвать существо в среду, где оно нежизнеспособно.\nПризванные существа не могут использовать заклинания и псевдозаклинания, воспроизводящие чары с дорогими реагентами (например, [[/spell/wish|желание]]).\nСущества призываются либо с шаблоном [[/bestiary/appendix/simpleTemplates?menu=celestial|«небожитель»]] (если вы добрый), либо [[/bestiary/appendix/simpleTemplates?menu=fiendish|«бестия»]] (если вы злой).\nЕсли вы нейтральны, то можете выбрать, какой из шаблонов применять. Существа всегда имеют такое же мировоззрение, как вы. Заклинание при этом получает соответствующие вашему мировоззрению дескрипторы.",
  "duration": "1 раунд/1 УЗ (П)",
  "effect": "1d3 вызванных существ",
  "kind": "spell",
  "nameEn": "Summon Minor Monster",
  "nameRu": "Призыв меньшего монстра",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Вызов 1d3 крошечных животных.",
  "slug": "summonMinorMonster",
  "spellResistance": 0,
  "subSchool": "призывание"
});
