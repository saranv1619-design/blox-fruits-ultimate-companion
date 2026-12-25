# Blox Fruits Ultimate Companion

A responsive, fan-made **browser companion dashboard** for personal Blox Fruits progress notes. This project uses the separate-dashboard option; it is not a Roblox Studio game or a Lua/Luau in-game UI.

## What is implemented

- **Overview:** editable player name (defaults to “Obito”), level, sea, race, money and fragments notes; level checkpoints; aggregate completion; category completion cards; open goals and recent activity.
- **Quest and boss checklists:** starter records include sea, location and recommended-level fields where supplied. Completion updates are recorded in the local activity list.
- **Progress modules:** fruit collection, rarity labels, mastery, user-entered awakening progress and notes; fighting-style mastery; raid awakening-move counts; Haki/Aura stage progress; race and Draco notes; event, exploration, material and accessory checklists; achievements and Elite Hunter target count.
- **Dojo:** all eight named belt-stage challenge entries with their listed requirements.
- **Filters:** All Features, each sea, and feature categories, plus text search.
- **Personal tools:** custom checklist records and goals; local profile and progress persistence.
- **Responsive dark UI:** desktop sidebar and mobile bottom navigation.

The included quest, boss, fruit, material and accessory entries are a **starter sample, not a complete or current game database**. In-game requirements and balance can change. Use custom trackers and notes for missing content and verify unlock, spawn, raid and challenge requirements in game. No live spawn polling or game-state connection is implemented.

The eight Dojo challenge names and requirement summaries are based on the community-maintained [Blox Fruits Wiki: Dojo Trainer](https://blox-fruits.fandom.com/wiki/Dojo_Trainer) page (checked 2026-12-25); verify them with the in-game trainer because wiki information can change.

## Architecture

```text
Blox-Fruits-Ultimate-Companion/
├── index.html                 # App shell, navigation and view markup
├── assets/
│   ├── css/
│   │   └── style.css          # Responsive theme and component styling
│   └── js/
│       ├── data.js            # Starter catalog, categories and checkpoints
│       ├── storage.js         # Defensive localStorage read/write and migration
│       ├── dashboard.js       # Shared escaping utility
│       └── app.js             # UI rendering, filters, profile and interactions
├── README.md
└── package.json               # Dependency-free JavaScript syntax check
```

`data.js` provides catalog records. `app.js` combines those records with user-created entries and a per-record progress map. `storage.js` stores the profile, checklist state, notes, goals, and recent activity under the browser localStorage key `blox-fruits-companion-v1`.

## Windows setup

1. Install a modern browser. Node.js is optional and only needed to run the syntax check.
2. Open `P:\Project\index.html` in the browser, or from PowerShell run:

   ```powershell
   Start-Process .\index.html
   ```

3. Use **All trackers** to search/filter, check off records, edit mastery or notes, and add custom tracker items. Use **Goals** for a separate personal checklist.
4. Progress is local to that browser profile on that device. It is not uploaded or synchronized.

If `file://` restrictions in a particular browser prevent local storage, run a static local web server from the project directory (for example, VS Code Live Server) and reopen the page at its localhost URL.

## Testing

Run the JavaScript syntax check from the project directory:

```powershell
npm run check
```

Then verify in a browser:

1. Overview loads and category percentages start at 0%.
2. Sea buttons update the profile and remain selected after reload.
3. All Features, each sea, each category and search narrow the tracker list; clearing the search restores it.
4. Complete a quest or boss, edit a note/mastery field, and confirm the activity and category percentages update.
5. Add a custom tracker and a goal, mark both complete, reload, and confirm they persist.
6. On the Fruits category, edit mastery/awakening notes and collection status; confirm the fruit count updates.
7. Resize to a narrow viewport and check bottom navigation and card layout.
8. Disable browser storage and confirm the UI shows a save error rather than claiming the change was saved.

## Troubleshooting

- **Progress does not persist:** allow site storage for the page. For `file://`, try a local static server. The save indicator reports storage failures.
- **A saved value looks stale:** check that you reopened the same browser profile and URL. Separate browser profiles and devices have separate local storage.
- **A tracker is missing:** use the feature filter or search, then add a custom tracker. The built-in catalog is intentionally incomplete.
- **A level is rejected:** the level input is limited to 1–2,800, matching this companion's current level-cap setting; update `levelCap` and checkpoints in `assets/js/data.js` if the game changes.
- **A requirement or spawn detail differs in game:** treat in-game information as current and edit the tracker's notes. This companion does not fetch live game data.

## Safety and scope

This dashboard has no Roblox client integration. It does not inject scripts, use executors, call undocumented Roblox APIs, bypass anti-cheat, automate gameplay, access private data, or acquire items. All completion and progress changes are made directly by the user in this page. No backend, account, or external font request is required.

## Future enhancements

- Import/export a user-owned backup file.
- Add accessible charts and configurable progress metrics.
- Expand the catalog from a maintained, verified public reference with update dates.
- Add optional server sync only with an explicit privacy and authentication design.
- If building an original Roblox experience later, implement server-authoritative persistence with documented Roblox services and separate Studio-tested Luau modules.
