// Ослабляющее Знамение (Debilitating Portent) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "witch",
      "level": 4,
      "name": "Ведьма"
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
      "alias": "spiritualist",
      "level": 4,
      "name": "Спиритуалист"
    },
    {
      "alias": "psychic",
      "level": 4,
      "name": "Экстрасенс"
    }
  ],
  "components": "С, Ж, СФ",
  "description": "Цель окружена светящейся зеленой аурой злой судьбы. Каждый раз, когда субъект заклинания совершает атаку или произносит заклинание, он должен успешно пройти испытание Воли с проверкой СЛ = 10 + 1/2 уровня заклинателя + [[/ability/charisma|Харизма]] (в случае [[/class/oracle|оракула]]), [[/ability/intelligence|Интеллект]] (в случае [[/class/witch|ведьмы]]) или [[/ability/wisdom|Мудрость]] (в случае [[/class/cleric|жреца]]). Если он не проходит проверку, он наносит половину урона атакой или заклинанием. Вы можете завершить это заклинание прерывающим действием, когда цель подтверждает критический удар; это так же отменяет критический удар. Атака, для которой вы отменили критический удар, все еще поражает, но наносит только половину урона.",
  "duration": "1 раунд/1 УЗ (П) см. текст",
  "kind": "spell",
  "nameEn": "Debilitating Portent",
  "nameRu": "Ослабляющее Знамение",
  "range": "Средний (100 футов + 10 футов/1 УЗ)",
  "savingThrow": "нет",
  "school": "Школа очарования",
  "schoolAlias": "enchantment",
  "shortDescription": "Злая судьба существа, уменьшает вдвое его урон при атаке или использовании заклинания.",
  "slug": "debilitatingPortent",
  "spellResistance": 1,
  "subSchool": "принуждение,разум",
  "target": "одно существо"
});
