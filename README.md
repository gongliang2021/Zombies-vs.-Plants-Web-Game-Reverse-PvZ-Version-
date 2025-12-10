# Reverse PvZ: Zombie Assault

A web-based tower defense game where roles are reversed: You control the Zombie army attacking the Plant defenses!

## Project Overview

- **Engine**: PhaserJS 3
- **Language**: JavaScript (ES6)
- **Architecture**: Modular Component-based

## How to Run

1. Open `index.html` in a modern web browser.
   - Note: Due to browser security policies (CORS), you might need to run this on a local server.
   - Using Python: `python3 -m http.server`
   - Using Node: `npx http-server`
   - VSCode: "Live Server" extension.

## Gameplay Instructions

### Goal
Clear all plants on the field to win the level.

### Controls
1. **Select Zombie**: Click on a zombie icon in the bottom panel to select a unit type.
   - **Normal Zombie**: Cheap, balanced.
   - **Buckethead**: Expensive, high health tank.
2. **Spawn Zombie**: Click on the **Left Side** of the grid (Columns 0-3) to spawn the selected zombie.
   - Spawning costs "Blood" (Resources).
3. **Collect Resources**: When plants are defeated, they drop **Blood**. Click on the red blood drops to collect them.

### Rules
- **Zombies**: Move automatically from Left to Right. They attack plants upon collision.
- **Plants**: AI automatically deploys plants on the Right side.
  - **Peashooter**: Shoots projectiles to the left.
  - **Wallnut**: High health barrier.
- **Victory**: Destroy all plants.
- **Defeat**: (Implied) Run out of resources and fail to clear plants. (Note: Zombies reaching the far right will despawn).

## Project Structure

- `index.html`: Main entry point. Loads Phaser and game scripts.
- `config/`: Configuration files.
  - `game.config.js`: Global settings (grid size, colors).
  - `units.config.js`: Stats for Zombies and Plants.
  - `levels.config.js`: Level specific settings (AI spawn rates).
- `src/`: Source code.
  - `game.js`: Phaser game initialization.
  - `scenes/`: Game states (Menu, Game, GameOver).
  - `entities/`: Game objects (Zombie, Plant, Projectile, BloodDrop).
  - `systems/`: Managers (AI, UI, Resources).
  - `utils/`: Helper functions.

## Development

To add new units:
1. Add stats to `config/units.config.js`.
2. Ensure logic handles new types in `src/entities/` if special behavior is needed.
3. Add UI button in `src/systems/UIManager.js` (Currently dynamic based on config).

## Architecture

The project follows a modular design where:
- **Entities** encapsulate their own logic (update, render, combat).
- **Systems** manage global states (UI, Resources, AI).
- **Scenes** manage the lifecycle of the game states.
