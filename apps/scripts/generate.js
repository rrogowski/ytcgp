const { readFileSync, writeFileSync } = require("node:fs");
const { join } = require("path");

const RELEASED_SET_NAMES = [
  // "Legend of Blue Eyes White Dragon",
  // "Starter Deck: Yugi",
  // "Starter Deck: Kaiba",
  // "Yu-Gi-Oh! Dark Duel Stories",
  // "McDonald's Promotional Cards",
  // "Metal Raiders",
  // "Spell Ruler",
  // "Tournament Pack: 1st Season",
  // "Tournament Pack: 2nd Season",
  // "Pharaoh's Servant",
  // "Booster Pack Collectors Tins 2002",
  // "Labyrinth of Nightmare",
  // "Shonen Jump Vol. 1 #1",
  // "Shonen Jump Vol. 2, Issue 1",
  // "Weekly Sh\u014dnen Jump 2003, Issue 3\u20134",
  // "Starter Deck: Joey",
  // "Starter Deck: Pegasus",
  // "Tournament Pack: 3rd Season",
  // "Shonen Jump Vol. 4, Issue 10",
  // "Shonen Jump May 2006 subscription bonus",
  // "Shonen Jump Vol. 4, Issue 11",
  // "Shonen Jump Vol. 4, Issue 12",
  // "Yu-Gi-Oh! Worldwide Edition - Stairway to the Destined Duel - Bundles",
  // "Yu-Gi-Oh! The Duelists of the Roses",
  // "Yu-Gi-Oh! Forbidden Memories promotional cards",
  // "Yu-Gi-Oh! The Eternal Duelist Soul Bundles",
  // "Legacy of Darkness",
  // "Pharaonic Guardian",
  // "Tournament Pack 4",
  // "Magician's Force",
  // "Dark Crisis",
  // "Invasion of Chaos",
  // "Ancient Sanctuary",
  // "Starter Deck: Yugi Evolution",
  // "Starter Deck: Kaiba Evolution",
  // "Collectible Tins 2004",
  // "Soul of the Duelist",
  // "Dark Beginning 1",
  // "Tournament Pack 5",
  // "Rise of Destiny",
  // "Structure Deck: Dragon's Roar",
  // "Structure Deck: Zombie Madness",
  "Flaming Eternity",
  "Structure Deck: Blaze of Destruction",
  "Structure Deck: Fury from the Deep",
];

const sets = JSON.parse(
  readFileSync(join(__dirname, "data/sets.json")).toString(),
);

const cards = JSON.parse(
  readFileSync(join(__dirname, "data/cards.json")).toString(),
);

const cardsMetadata = [];
const packs = [];

const main = () => {
  for (const setName of RELEASED_SET_NAMES) {
    const set = sets.find((s) => s.name.en === setName);
    if (!set) {
      throw Error(`set not found: ${setName}`);
    }

    const locale = set.locales.en ?? set.locales.na;
    const setCode = locale.prefix.split("-")[0];
    const imageUrl = locale.image;

    packs.push({ code: setCode, name: setName, imageUrl });

    const contents = set.contents.find(
      (c) => c.locales.includes("en") || c.locales.includes("na"),
    );
    if (!contents) {
      throw Error(`no contents found: ${setName}`);
    }

    contents.cards.forEach((instance) => {
      const card = cards.find(({ id }) => id === instance.card);
      if (!card) {
        throw Error(`could not find card: ${instance.card}`);
      }
      cardsMetadata.push({
        code: `${locale.prefix}${instance.suffix}`,
        name: card.text.en.name,
        rarity: "Common",
        imageUrl: locale.cardImages.unlimited?.[instance.id] ?? null,
        cardType: card.cardType,
        subcategory: card.subcategory,
        attribute: card.attribute,
        classifications: card.classifications,
        monsterCardTypes: card.monsterCardTypes,
        type: card.type,
        level: card.level,
        atk: card.atk,
        def: card.def,
      });
    });
  }

  writeFileSync(join(__dirname, "packs.json"), JSON.stringify(packs));
  writeFileSync(join(__dirname, "cards.json"), JSON.stringify(cardsMetadata));
};

main();
