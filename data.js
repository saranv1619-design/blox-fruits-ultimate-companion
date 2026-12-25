window.CompanionData = {
  levelCap: 2800,
  checkpoints: [50, 100, 200, 300, 500, 700, 1000, 1500, 2000, 2500, 2800],
  seas: ['All Seas', 'First Sea', 'Second Sea', 'Third Sea'],
  categories: [
    'Quests', 'Bosses', 'Fruits', 'Raids', 'Races', 'Fighting Styles',
    'Haki', 'Sea Events', 'Materials', 'Accessories', 'Achievements'
  ],
  items: [
    { id: 'quest-bandit', name: 'Bandit quest', category: 'Quests', sea: 'First Sea', location: 'Starter Island', recommendedLevel: 1, description: 'Track your early quest progress.' },
    { id: 'quest-jungle', name: 'Monkey quest', category: 'Quests', sea: 'First Sea', location: 'Jungle', recommendedLevel: 10, description: 'Track your Jungle quest progress.' },
    { id: 'quest-raider', name: 'Raider quest', category: 'Quests', sea: 'Second Sea', location: 'Kingdom of Rose', recommendedLevel: 700, description: 'Track your Second Sea progression.' },
    { id: 'quest-factory', name: 'Factory Staff quest', category: 'Quests', sea: 'Second Sea', location: 'Kingdom of Rose', recommendedLevel: 800, description: 'Track your Factory Staff quest progress.' },
    { id: 'quest-pirate-millionaire', name: 'Pirate Millionaire quest', category: 'Quests', sea: 'Third Sea', location: 'Port Town', recommendedLevel: 1500, description: 'Track your Third Sea progression.' },
    { id: 'quest-dragon-crew', name: 'Dragon Crew Warrior quest', category: 'Quests', sea: 'Third Sea', location: 'Hydra Island', recommendedLevel: 1575, description: 'Track your Hydra Island quest progress.' },

    { id: 'boss-gorilla-king', name: 'Gorilla King', category: 'Bosses', sea: 'First Sea', location: 'Jungle', recommendedLevel: 20, description: 'Personal encounter checklist. Spawn timing is not predicted.' },
    { id: 'boss-saber-expert', name: 'Saber Expert', category: 'Bosses', sea: 'First Sea', location: 'Jungle (Saber puzzle)', recommendedLevel: 200, description: 'Record your encounter and any personal notes.' },
    { id: 'boss-don-swan', name: 'Don Swan', category: 'Bosses', sea: 'Second Sea', location: 'Mansion, Kingdom of Rose', recommendedLevel: 1000, description: 'Personal encounter checklist. Verify current details in game.' },
    { id: 'boss-awakened-ice-admiral', name: 'Awakened Ice Admiral', category: 'Bosses', sea: 'Second Sea', location: 'Ice Castle', recommendedLevel: 700, description: 'Record your encounter and any personal notes.' },
    { id: 'boss-stone', name: 'Stone', category: 'Bosses', sea: 'Third Sea', location: 'Port Town', recommendedLevel: 1550, description: 'Personal encounter checklist. Spawn timing is not predicted.' },
    { id: 'boss-beautiful-pirate', name: 'Beautiful Pirate', category: 'Bosses', sea: 'Third Sea', location: 'Floating Turtle', recommendedLevel: 1950, description: 'Record your encounter and any personal notes.' },

    { id: 'style-dark-step', name: 'Dark Step', category: 'Fighting Styles', sea: 'First Sea', requirements: 'Track purchase, unlocks, and mastery in your notes.', description: 'Starter fighting-style progress.' },
    { id: 'style-electric', name: 'Electric', category: 'Fighting Styles', sea: 'First Sea', requirements: 'Track purchase, unlocks, and mastery in your notes.', description: 'Starter fighting-style progress.' },
    { id: 'style-water-kung-fu', name: 'Water Kung Fu', category: 'Fighting Styles', sea: 'First Sea', requirements: 'Track purchase, unlocks, and mastery in your notes.', description: 'Starter fighting-style progress.' },
    { id: 'style-death-step', name: 'Death Step', category: 'Fighting Styles', sea: 'Second Sea', requirements: 'Record your unlock requirement and mastery notes.', description: 'Second Sea fighting-style progress.' },
    { id: 'style-sharkman-karate', name: 'Sharkman Karate', category: 'Fighting Styles', sea: 'Second Sea', requirements: 'Record your unlock requirement and mastery notes.', description: 'Second Sea fighting-style progress.' },
    { id: 'style-electric-claw', name: 'Electric Claw', category: 'Fighting Styles', sea: 'Third Sea', requirements: 'Record your unlock requirement and mastery notes.', description: 'Third Sea fighting-style progress.' },
    { id: 'style-dragon-talon', name: 'Dragon Talon', category: 'Fighting Styles', sea: 'Third Sea', requirements: 'Record your unlock requirement and mastery notes.', description: 'Third Sea fighting-style progress.' },
    { id: 'style-godhuman', name: 'Godhuman', category: 'Fighting Styles', sea: 'Third Sea', requirements: 'Record your unlock requirement and mastery notes.', description: 'Late-game fighting-style milestone.' },
    { id: 'style-sanguine-art', name: 'Sanguine Art', category: 'Fighting Styles', sea: 'Third Sea', requirements: 'Record your unlock requirement and mastery notes.', description: 'Late-game fighting-style milestone.' },

    { id: 'fruit-rocket', name: 'Rocket', category: 'Fruits', rarity: 'Common', description: 'Collection, mastery, and awakening tracker.' },
    { id: 'fruit-light', name: 'Light', category: 'Fruits', rarity: 'Uncommon', description: 'Collection, mastery, and awakening tracker.' },
    { id: 'fruit-buddha', name: 'Buddha', category: 'Fruits', rarity: 'Legendary', description: 'Collection, mastery, and awakening tracker.' },
    { id: 'fruit-portal', name: 'Portal', category: 'Fruits', rarity: 'Legendary', description: 'Collection, mastery, and awakening tracker.' },
    { id: 'fruit-dough', name: 'Dough', category: 'Fruits', rarity: 'Mythical', description: 'Collection, mastery, and awakening tracker.' },
    { id: 'fruit-dragon', name: 'Dragon', category: 'Fruits', rarity: 'Mythical', description: 'Collection, mastery, and awakening tracker.' },
    { id: 'fruit-kitsune', name: 'Kitsune', category: 'Fruits', rarity: 'Mythical', description: 'Collection, mastery, and awakening tracker.' },

    { id: 'raid-flame', name: 'Flame Raid', category: 'Raids', sea: 'Second Sea', description: 'Track raid clears and any awakening progress.' },
    { id: 'raid-ice', name: 'Ice Raid', category: 'Raids', sea: 'Second Sea', description: 'Track raid clears and any awakening progress.' },
    { id: 'raid-buddha', name: 'Buddha Raid', category: 'Raids', sea: 'Second Sea', description: 'Track raid clears and any awakening progress.' },
    { id: 'raid-dough', name: 'Dough Raid', category: 'Raids', sea: 'Second Sea', description: 'Track raid clears and any awakening progress.' },

    { id: 'race-human', name: 'Human', category: 'Races', sea: 'First Sea', description: 'Track your selected race and upgrade milestones.' },
    { id: 'race-shark', name: 'Shark V2 / V3', category: 'Races', sea: 'Second Sea', description: 'Record race upgrade requirements and completion notes.' },
    { id: 'race-angel', name: 'Angel V2 / V3', category: 'Races', sea: 'Second Sea', description: 'Record race upgrade requirements and completion notes.' },
    { id: 'race-rabbit', name: 'Rabbit V2 / V3', category: 'Races', sea: 'Second Sea', description: 'Record race upgrade requirements and completion notes.' },
    { id: 'race-ghoul', name: 'Ghoul V2 / V3', category: 'Races', sea: 'Second Sea', description: 'Record race upgrade requirements and completion notes.' },
    { id: 'race-cyborg', name: 'Cyborg V2 / V3', category: 'Races', sea: 'Second Sea', description: 'Record race upgrade requirements and completion notes.' },
    { id: 'race-v4-trial', name: 'Race V4 trial', category: 'Races', sea: 'Third Sea', requirements: 'Full Moon reminder: check the in-game moon phase before a trial.', description: 'Track trial attempts and V4 progress.' },
    { id: 'race-draco', name: 'Draco progression', category: 'Races', sea: 'Third Sea', requirements: 'Record each Draco unlock step as you complete it.', description: 'Personal checklist for Draco progression.' },

    { id: 'haki-aura', name: 'Aura (Enhancement)', category: 'Haki', description: 'Track your Aura stage and training notes.', progressLabel: 'Stage', progressMax: 5, progressUnit: 'stages' },
    { id: 'haki-instinct', name: 'Instinct', category: 'Haki', sea: 'First Sea', description: 'Track your Instinct progress and personal notes.' },
    { id: 'haki-instinct-v2', name: 'Instinct V2', category: 'Haki', sea: 'Third Sea', requirements: 'Record the current unlock conditions and your progress.', description: 'Personal Instinct V2 checklist.' },

    { id: 'event-ship-raid', name: 'Ship Raid', category: 'Sea Events', sea: 'First Sea', description: 'Record event encounters and exploration notes.' },
    { id: 'event-sea-beast', name: 'Sea Beast', category: 'Sea Events', sea: 'Second Sea', description: 'Track encounters; no spawn timer is assumed.' },
    { id: 'event-terror-shark', name: 'Terror Shark', category: 'Sea Events', sea: 'Third Sea', description: 'Record event encounters and exploration notes.' },
    { id: 'event-mirage-island', name: 'Mirage Island', category: 'Sea Events', sea: 'Third Sea', description: 'Track exploration and your location notes.' },

    { id: 'dojo-white', name: 'Admittance · White Belt', category: 'Achievements', sea: 'Third Sea', location: 'Dragon Dojo, Hydra Island', requirements: 'Defeat 20–30 NPCs within 100 levels above or below your current level.', description: 'Dojo Trainer challenge 1 of 8.' },
    { id: 'dojo-yellow', name: 'Water Warrior · Yellow Belt', category: 'Achievements', sea: 'Third Sea', location: 'Dragon Dojo, Hydra Island', requirements: 'Defeat 5 Sea Entities. Sharks and Piranhas count; Sea Beasts and Rumbling Waters do not.', description: 'Dojo Trainer challenge 2 of 8. Ship Raid boats contribute partial progress.' },
    { id: 'dojo-orange', name: 'Diplomacy · Orange Belt', category: 'Achievements', sea: 'Third Sea', location: 'Dragon Dojo, Hydra Island', requirements: 'Complete a successful trade with another player.', description: 'Dojo Trainer challenge 3 of 8.' },
    { id: 'dojo-green', name: 'Beyond the Horizon · Green Belt', category: 'Achievements', sea: 'Third Sea', location: 'Dragon Dojo, Hydra Island', requirements: 'Travel to Sea Danger Level 4–6 and remain there for 5–10 minutes. Being on the boat is sufficient; you do not need to drive.', description: 'Dojo Trainer challenge 4 of 8.' },
    { id: 'dojo-blue', name: 'Saikeirei · Blue Belt', category: 'Achievements', sea: 'Third Sea', location: 'Dragon Dojo, Hydra Island', requirements: 'Pick up a fruit dropped by another player, then drop a fruit to that same player.', description: 'Dojo Trainer challenge 5 of 8.' },
    { id: 'dojo-purple', name: 'Hanto · Purple Belt', category: 'Achievements', sea: 'Third Sea', location: 'Dragon Dojo, Hydra Island', requirements: 'Defeat 3 Elite Pirates.', description: 'Dojo Trainer challenge 6 of 8.' },
    { id: 'dojo-red', name: 'Teitoku · Red Belt', category: 'Achievements', sea: 'Third Sea', location: 'Dragon Dojo, Hydra Island', requirements: 'Defeat a Terrorshark or complete a Rumbling Waters Sea Event.', description: 'Dojo Trainer challenge 7 of 8.' },
    { id: 'dojo-black', name: 'Ryu to Ittai · Black Belt', category: 'Achievements', sea: 'Third Sea', location: 'Dragon Dojo, Hydra Island', requirements: 'Complete the Prehistoric Island event and collect at least 3 Dinosaur Bones during that event.', description: 'Dojo Trainer challenge 8 of 8.' },
    { id: 'achievement-elite-hunter', name: 'Elite Hunter', category: 'Achievements', sea: 'Third Sea', description: 'Track your Elite Hunter progress and encounter notes.', progressLabel: 'Targets', progressMax: 30, progressUnit: 'targets' },
    { id: 'achievement-1000-quests', name: 'Quest milestone', category: 'Achievements', description: 'Choose your own quest milestone and track it here.', progressLabel: 'Completed', progressMax: 100, progressUnit: 'quests' },

    { id: 'material-scrap-metal', name: 'Scrap Metal', category: 'Materials', description: 'Track collection and add your own amount or requirement notes.' },
    { id: 'material-magma-ore', name: 'Magma Ore', category: 'Materials', description: 'Track collection and add your own amount or requirement notes.' },
    { id: 'material-dragon-scales', name: 'Dragon Scales', category: 'Materials', sea: 'Third Sea', description: 'Track collection and add your own amount or requirement notes.' },
    { id: 'material-leather', name: 'Leather', category: 'Materials', description: 'Track collection and add your own amount or requirement notes.' },

    { id: 'accessory-dark-coat', name: 'Dark Coat', category: 'Accessories', sea: 'First Sea', description: 'Track the accessory and keep your own drop notes.' },
    { id: 'accessory-swan-glasses', name: 'Swan Glasses', category: 'Accessories', sea: 'Second Sea', description: 'Track the accessory and keep your own drop notes.' },
    { id: 'accessory-cool-shades', name: 'Cool Shades', category: 'Accessories', sea: 'First Sea', description: 'Track the accessory and keep your own drop notes.' },
    { id: 'accessory-pilot-helmet', name: 'Pilot Helmet', category: 'Accessories', sea: 'Second Sea', description: 'Track the accessory and keep your own drop notes.' }
  ]
};
