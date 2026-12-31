// Громовые Барабаны (Thundering Drums) — spells
addEntry("spells", {
  "area": "конусообразный взрыв",
  "book": "Advanced Player's Guide",
  "bookAbbreviation": "APG",
  "bookAlias": "advancedPlayerGuide",
  "bookOrder": 2,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "bard",
      "level": 3,
      "name": "Бард"
    },
    {
      "alias": "skald",
      "level": 3,
      "name": "Скальд"
    }
  ],
  "components": "С, Ж",
  "description": "Вы ударяете землю перед собой, наполняя область перед вами громом грохочущих барабанов. Любое существо в этой области получает 1d8 пунктов звукового урона за уровень заклинателя (максимум 5d8) и подвержено сотрясению. Успешное испытание Стойкости вдвое уменьшает урон и сводит на нет вероятность быть сбитым с ног.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Thundering Drums",
  "nameRu": "Громовые Барабаны",
  "range": "15 футов",
  "savingThrow": "Стойкость частично;",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "1d8 урона/1 УЗ и сбит с ног.",
  "slug": "thunderingDrums",
  "spellResistance": 1,
  "subSchool": "звук"
});
