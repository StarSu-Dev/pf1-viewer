// Перегрузка синапса (Synapse Overload) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "mesmerist",
      "level": 4,
      "name": "Гипнотизёр"
    },
    {
      "alias": "psychic",
      "level": 5,
      "name": "Экстрасенс"
    }
  ],
  "components": "С",
  "description": "Вы заставляете разум цели высвободить огромный поток информации, переполняющий ее тело, в результате чего синапсы цели срабатывают. Цель получает 1d6 пунктов электрического урона за уровень заклинателя (максимум 15d6) и ошеломлена на 1 минуту. Успешное испытание Стойкости не уменьшает урон, но сводит на нет эффект ошеломления.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Synapse Overload",
  "nameRu": "Перегрузка синапса",
  "range": "касание",
  "savingThrow": "Стойкости частично (см. текст)",
  "school": "Школа прорицания",
  "schoolAlias": "divination",
  "shortDescription": "Наносит 1d6 пунктов урона за уровень и ошеломляет цель на 1 минуту.",
  "slug": "synapseOverload",
  "spellResistance": 1,
  "subSchool": "разум",
  "target": "живое существо (которого коснулись)"
});
