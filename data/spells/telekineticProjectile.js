// Телекинетический снаряд (Telekinetic Projectile) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "occultist",
      "level": 0,
      "name": "Оккультист"
    },
    {
      "alias": "spiritualist",
      "level": 0,
      "name": "Спиритуалист"
    },
    {
      "alias": "psychic",
      "level": 0,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Вы бросаете в цель предмет весом до 5 фунтов. Вы должны преуспеть в дистанционной атаке (а не в дистанционной касательной атаке), чтобы поразить вашу цель; если вы попали, вы нанесете 1d6 пунктов дробящего урона как цели, так и объекту. Тип брошенного объекта не меняет тип урона или какие-либо другие свойства атаки, даже если вы бросаете таким образом оружие или магический предмет.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Telekinetic Projectile",
  "nameRu": "Телекинетический снаряд",
  "range": "близкая (25 футов + 5 футов/2 УЗ)",
  "savingThrow": "нет",
  "school": "Школа разрушения",
  "schoolAlias": "evocation",
  "shortDescription": "Телекинетически бросает объект, нанося 1d6 пунктов урона цели и объекту.",
  "slug": "telekineticProjectile",
  "spellResistance": 0
});
