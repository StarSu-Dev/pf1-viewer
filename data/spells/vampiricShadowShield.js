// Вампирский теневой щит (Vampiric Shadow Shield) — spells
addEntry("spells", {
  "book": "Advanced Class Guide",
  "bookAbbreviation": "ACG",
  "bookAlias": "advancedClassGuide",
  "bookOrder": 3,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "arcanist",
      "level": 5,
      "name": "Арканист"
    },
    {
      "alias": "wizard",
      "level": 5,
      "name": "Волшебник"
    },
    {
      "alias": "magus",
      "level": 5,
      "name": "Колдун"
    },
    {
      "alias": "spiritualist",
      "level": 5,
      "name": "Спиритуалист"
    },
    {
      "alias": "sorcerer",
      "level": 5,
      "name": "Чародей"
    }
  ],
  "components": "С, Ж",
  "description": "Это заклинание окутывает вас энергией тьмы и наносит урон тем, кто атакует вас в ближнем бою. Любое существо, атакующее вас естественным оружием или оружием ближнего боя, наносит вам обычный урон при попадании, но само получает при этом 1d6 урона негативной энергии + 1 за единицу вашего УЗ (максимум +15). Если у нападающего есть УкМ, то она может защитить от этого урона. Те, кто пользуется длинным оружием, не получают этого урона при атаке. Когда атакующий получает урон от заклинания, вы восстанавливаете количество ПЗ, равное 25% урона, нанесенного заклинанием.",
  "duration": "1 раунд/1 УЗ (П)",
  "kind": "spell",
  "nameEn": "Vampiric Shadow Shield",
  "nameRu": "Вампирский теневой щит",
  "range": "на себя",
  "school": "Школа некромантии",
  "schoolAlias": "necromancy",
  "shortDescription": "Наносит урон негативной энергией атакующим вас, а атаки исцеляют вас.",
  "slug": "vampiricShadowShield",
  "spellResistance": 3,
  "target": "вы сами"
});
