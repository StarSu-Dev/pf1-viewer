// Починка (Mending) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "10 минут",
  "classes": [
    {
      "alias": "adept",
      "level": 0,
      "name": "Адепт"
    },
    {
      "alias": "arcanist",
      "level": 0,
      "name": "Арканист"
    },
    {
      "alias": "bard",
      "level": 0,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 0,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 0,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 0,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 0,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 0,
      "name": "Жрец Войны"
    },
    {
      "alias": "unchainedSummoner",
      "level": 0,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "occultist",
      "level": 0,
      "name": "Оккультист"
    },
    {
      "alias": "omdura",
      "level": 0,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 0,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 0,
      "name": "Охотник"
    },
    {
      "alias": "summoner",
      "level": 0,
      "name": "Призыватель"
    },
    {
      "alias": "skald",
      "level": 0,
      "name": "Скальд"
    },
    {
      "alias": "spiritualist",
      "level": 0,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 0,
      "name": "Чародей"
    },
    {
      "alias": "shaman",
      "level": 0,
      "name": "Шаман"
    },
    {
      "alias": "psychic",
      "level": 0,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание чинит поврежденные предметы, восстанавливая 1d4 пункта прочности. Если предмет сломан, то он перестает быть таковым, как только у него появляется хотя бы половина от полного количества пунктов прочности. Чтобы это заклинание сработало, все части предмета должны быть рядом. Чинить таким образом волшебные предметы можно, но ваш УЗ должен быть выше УЗ предмета или равным ему. Уничтоженные волшебные предметы (с 0 пунктов прочности и меньше) починить таким образом можно, но заклинание не восстанавливает их волшебные свойства. На существ (включая конструкции) это заклинание не действует. Оно не может отменить случившиеся с предметами искажения или превращения - только компенсировать нанесенный урон.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Mending",
  "nameRu": "Починка",
  "range": "10 футов",
  "savingThrow": "Воли отменяет (безвредно, предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "schools": [
    {
      "alias": "wuXingMetal",
      "name": "Школа металла",
      "type": "У-син"
    }
  ],
  "shortDescription": "Устраняет мелкие поломки.",
  "slug": "mending",
  "spellResistance": 2,
  "target": "один предмет весом до 1 фунта/1 УЗ"
});
