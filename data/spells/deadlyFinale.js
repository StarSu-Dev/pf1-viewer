// Смертельный Финал (Deadly Finale) — spells
addEntry("spells", {
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "bard",
      "level": 6,
      "name": "Бард"
    },
    {
      "alias": "skald",
      "level": 6,
      "name": "Скальд"
    }
  ],
  "components": "С, Ж",
  "description": "Для использования этого заклинания у вас должна быть функция класса Выступление Барда.\nВы внезапно прерываете свое действие, нанося 2d8 пунктов звукового урона каждой цели. Кроме того, каждая цель получает 3d6 пунктов урона от кровотечения в течение 1d6 раундов. Успешная проверка Стойкости сводит на нет урон кровотечения, но не урон звука.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Deadly Finale",
  "nameRu": "Смертельный Финал",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "Стойкости ослабляет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Наносит 2d8 урона нескольким целям.",
  "slug": "deadlyFinale",
  "spellResistance": 1,
  "subSchool": "звук",
  "target": "1 существо / 3 УЗ, два из которых не могут быть дальше 30 футов друг от друга"
});
