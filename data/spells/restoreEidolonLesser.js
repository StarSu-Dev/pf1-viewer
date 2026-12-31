// Восстановление Эйдолона, Низшее (Restore Eidolon, Lesser) — spells
addEntry("spells", {
  "book": "Ultimate Magic",
  "bookAbbreviation": "UM",
  "bookAlias": "ultimateMagic",
  "bookOrder": 6,
  "castingTime": "3 раунда",
  "classes": [
    {
      "alias": "unchainedSummoner",
      "level": 2,
      "name": "Нескованный призыватель"
    },
    {
      "alias": "summoner",
      "level": 2,
      "name": "Призыватель"
    }
  ],
  "components": "С, Ж",
  "description": "Низшее Восстановление Эйдолона рассеивает все магические эффекты, временно снижающие характеристики [[/bestiary/eidolon|эйдолона]], или снимает 1d4 урона, нанесенного одной характеристике. Оно также снимает состояние утомления и улучшает состояние бессилия до утомления. Оно не возвращает потерянные пункты характеристик.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Restore Eidolon, Lesser",
  "nameRu": "Восстановление Эйдолона, Низшее",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Убирает штрафы к характеристике или восстанавливает 1d4 урона, нанесенного характеристике для эйдолона.",
  "slug": "restoreEidolonLesser",
  "spellResistance": 2,
  "subSchool": "исцеление",
  "target": "эйдолон (которого коснулись)"
});
