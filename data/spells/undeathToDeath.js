// Упокоение нежити (Undeath to Death) — spells
addEntry("spells", {
  "area": "несколько представителей нежити в радиусе 40 футов (взрыв)",
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 6,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 6,
      "name": "Волшебник"
    },
    {
      "alias": "cleric",
      "level": 6,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 6,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 6,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 6,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 6,
      "name": "Оракул"
    },
    {
      "alias": "spiritualist",
      "level": 6,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 6,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж, Р/СФ (алмазная пыль стоимостью 500 зм)",
  "description": "Круг смерти мгновенно уничтожает нежить. Это заклинание уничтожает 1d4 КЗ нежити за единицу УЗ (максимум 20d4). Первыми подвергаются его действию те существа, у которых количество КЗ меньше; из существ с одинаковым количеством КЗ первыми выбираются те, кто находится ближе всех к центру действия заклинания. Упокоение нежити не действует на существ, количество КЗ которых 9 или больше. Если у заклинания остаются лишние КЗ и их недостаточно, чтобы уничтожить кого-то из оставшихся в зоне действия, то они просто пропадают.",
  "duration": "мгновенное",
  "kind": "spell",
  "nameEn": "Undeath to Death",
  "nameRu": "Упокоение нежити",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "Воли отменяет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Уничтожает 1d4 КЗ нежити/УЗ (до 20d4).",
  "slug": "undeathToDeath",
  "spellResistance": 1
});
