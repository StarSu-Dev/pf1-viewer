// Касание Слизи (Touch Of Slime) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "alchemist",
      "level": 4,
      "name": "Алхимик"
    },
    {
      "alias": "arcanist",
      "level": 4,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 4,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 4,
      "name": "Волшебник"
    },
    {
      "alias": "druid",
      "level": 4,
      "name": "Друид"
    },
    {
      "alias": "bloodrager",
      "level": 4,
      "name": "Кровавая ярость"
    },
    {
      "alias": "hunter",
      "level": 4,
      "name": "Охотник"
    },
    {
      "alias": "investigator",
      "level": 4,
      "name": "Следователь"
    },
    {
      "alias": "sorcerer",
      "level": 4,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, Р (капля кислоты и черный стеклянный шар)",
  "description": "Вы создаете покрытие из слизи на руке. Когда вы совершаете успешную рукопашную атаку касанием слизи, она освобождает вас и прилипает к цели, и в этот момент он действует как [[/dungeons|зеленая слизь]], нанося 1d3 пунктов урона [[/ability/constitution|Выносливости]] за раунд. Все, что уничтожает зеленую слизь (соскоб, замерзание, сжигание, резка, солнечный свет или [[/spell/removeDisease|исцеление от болезней]]), уничтожает эту слизь. Если слизь убивает существо, она поглощает тело и умирает. Слизь не может быть перенесена на существо, отличное от исходной цели, и умирает, если отделена от исходной цели.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Touch Of Slime",
  "nameRu": "Касание Слизи",
  "range": "касание",
  "savingThrow": "Стойкость отменяет",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Касание заражает цель зеленой слизью.",
  "slug": "touchOfSlime",
  "spellResistance": 1,
  "subSchool": "созидание,болезнь",
  "target": "живое существо (которого коснулись)"
});
