// Одержимость предмета, высшая (Object Possession, Greater) — spells
addEntry("spells", {
  "book": "Occult Adventures",
  "bookAbbreviation": "OA",
  "bookAlias": "occultAdventures",
  "bookOrder": 300,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 7,
      "name": "Арканист"
    },
    {
      "alias": "witch",
      "level": 7,
      "name": "Ведьма"
    },
    {
      "alias": "wizard",
      "level": 7,
      "name": "Волшебник"
    },
    {
      "alias": "occultist",
      "level": 5,
      "name": "Оккультист"
    },
    {
      "alias": "spiritualist",
      "level": 6,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 7,
      "name": "Чародей"
    },
    {
      "alias": "psychic",
      "level": 6,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание действует как [[/spell/objectPossession|одержимость предмета]], за исключением случаев, указанных выше. Одержимый оживший объект имеет несколько элементов конструкции, соответствующих его размеру (до 5 ЭК для гигантских объектов). Ваш серебряный шнур простирается до среднего диапазона (100 футов + 10 футов/уровень).\nВы можете попытаться завладеть конструкцией вместо оставленного без присмотра объекта в качестве вашего первого одержимого этим заклинанием. Если вы это сделаете, это заклинание действует как [[/spell/controlConstruct|контроль конструкции]], за исключением случаев, указанных выше.",
  "duration": "10 минут/уровень (П)",
  "kind": "spell",
  "nameEn": "Object Possession, Greater",
  "nameRu": "Одержимость предмета, высшая",
  "range": "средняя (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "нет",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Спроецируйте свою душу в более мощный объект, а также вы можете подвергать одержимости конструкции.",
  "slug": "objectPossessionGreater",
  "spellResistance": 0,
  "target": "оставленный без присмотра гигантский или более мелкий объект (минимум маленький) или конструкция"
});
