// Солнечный Металл (Sun Metal) — spells
addEntry("spells", {
  "book": "Ultimate Combat",
  "bookAbbreviation": "UC",
  "bookAlias": "ultimateCombat",
  "bookOrder": 4,
  "castingTime": "1 основное действие",
  "classes": [
    {
      "alias": "cleric",
      "level": 1,
      "name": "Жрец"
    },
    {
      "alias": "warpriest",
      "level": 1,
      "name": "Жрец Войны"
    },
    {
      "alias": "omdura",
      "level": 1,
      "name": "Омдура"
    },
    {
      "alias": "oracle",
      "level": 1,
      "name": "Оракул"
    },
    {
      "alias": "hunter",
      "level": 1,
      "name": "Охотник"
    },
    {
      "alias": "paladin",
      "level": 1,
      "name": "Паладин"
    },
    {
      "alias": "ranger",
      "level": 1,
      "name": "Следопыт"
    }
  ],
  "components": "С, Ж",
  "description": "Выбранное оружие воспламеняется огнем, который не наносит вред ни оружию ни владельцу, но наносит урон тем, кто поражен оружием.\nКогда владелец оружия наносит урон этим оружием, он наносит дополнительно 1d4 пунктов урона от огня. Этот урон не умножается в случае критического удара. Этот эффект немедленно заканчивается, если оружие погружено в воду. Этот эффект не складывается с особой способностью оружия [[/magicItems/weapons?scroll=flaming|огненное]] или [[/magicItems/weapons?scroll=flamingBurst|огненного взрыва]] или любым другим эффектом, который дает оружию дополнительный урон от огня. Он не действует на оружие с особой способностью [[/magicItems/weapons?scroll=frost|ледяное]] или [[/magicItems/weapons?scroll=icyBurst|ледяного взрыва]] или любым другим эффектом, который дает оружию дополнительный холодный урон.",
  "duration": "1 раунд/1 УЗ (см. текст)",
  "kind": "spell",
  "nameEn": "Sun Metal",
  "nameRu": "Солнечный Металл",
  "range": "касание",
  "savingThrow": "Стойкость отменяет (предмет)",
  "school": "Школа превращения",
  "schoolAlias": "transmutation",
  "shortDescription": "Выбранное оружие воспламеняется огнем, который не наносит вред ни оружию ни владельцу, но наносит урон тем, кто поражен оружием.",
  "slug": "sunMetal",
  "spellResistance": 1,
  "subSchool": "огонь",
  "target": "одно оружие ближнего боя"
});
