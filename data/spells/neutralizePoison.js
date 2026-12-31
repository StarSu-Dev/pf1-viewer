// Нейтрализация яда (Neutralize Poison) — spells
addEntry("spells", {
  "book": "Core Rulebook",
  "bookAbbreviation": "CR",
  "bookAlias": "coreRulebook",
  "bookOrder": 1,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "adept",
      "level": 3,
      "name": "Адепт"
    },
    {
      "alias": "alchemist",
      "level": 4,
      "name": "Алхимик"
    },
    {
      "alias": "bard",
      "level": 4,
      "name": "Бард"
    },
    {
      "alias": "witch",
      "level": 4,
      "name": "Ведьма"
    },
    {
      "alias": "druid",
      "level": 3,
      "name": "Друид"
    },
    {
      "alias": "cleric",
      "level": 4,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 4,
      "name": "Жрец Войны"
    },
    {
      "alias": "inquisitor",
      "level": 4,
      "name": "Инквизитор"
    },
    {
      "alias": "omdura",
      "level": 4,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 4,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 3,
      "name": "Охотник"
    },
    {
      "alias": "vampireHunter",
      "level": 4,
      "name": "Охотник на вампиров"
    },
    {
      "alias": "paladin",
      "level": 4,
      "name": "Паладин"
    },
    {
      "alias": "skald",
      "level": 4,
      "name": "Скальд"
    },
    {
      "alias": "investigator",
      "level": 4,
      "name": "Следователь"
    },
    {
      "alias": "ranger",
      "level": 3,
      "name": "Следопыт"
    },
    {
      "alias": "spiritualist",
      "level": 4,
      "name": "Спиритуалист"
    },
    {
      "alias": "shaman",
      "level": 4,
      "name": "Шаман"
    }
  ],
  "components": "С, Ж. Р/СФ (уголь)",
  "description": "Вы нейтрализуете любой яд в существе или предмете, которого касаетесь. Если вы направляете заклинание на существо, то должны пройти проверку УЗ (1d20 + УЗ) со СЛ для каждого вида яда, который есть в его организме. При успехе яд считается нейтрализованным и вылеченное существо больше не получает от него никаких повреждений; временные состояния отравления при этом снимаются, но результаты мгновенных воздействий вроде урона ПЗ или характеристикам остаются.\nЭтим заклинанием вы также можете нейтрализовать токсичность ядовитого существа или отравленного предмета на 10 минут за УЗ. Существо при этом получает шанс пройти испытание Воли, чтобы отменить эффект.",
  "duration": "мгновенное или 10 мин./1 УЗ; см. текст",
  "kind": "spell",
  "nameEn": "Neutralize Poison",
  "nameRu": "Нейтрализация яда",
  "range": "касание",
  "savingThrow": "Воли отменяет (безвредно, предмет)",
  "school": "Школа воплощения",
  "schoolAlias": "conjuration",
  "shortDescription": "Наделяет невосприимчивостью к яду, производит детоксикацию.",
  "slug": "neutralizePoison",
  "spellResistance": 2,
  "subSchool": "исцеление",
  "target": "существо или предмет до 1 куб. фута/1 УЗ (которых коснулись)"
});
