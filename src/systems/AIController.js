class AIController {
    constructor(scene) {
        this.scene = scene;
        this.config = LevelConfig.level1;
        this.nextSpawnTime = 0;
    }
    
    update(time, delta) {
        if (time > this.nextSpawnTime) {
            this.spawnPlant();
            this.nextSpawnTime = time + this.config.plantSpawnInterval;
        }
    }
    
    spawnPlant() {
        // AI Logic: Randomly pick a row, and pick a column on the RIGHT side.
        // Map: 5 rows, 9 cols.
        // Left side (0-3) is for Zombies/Player. Right side (4-8) is for Plants?
        // Prompt: "Left is player operation area... Right is plant defense area"
        // Let's define Plant Area as cols 5-8 (indices 4-8).
        
        const row = Phaser.Math.Between(0, this.config.gridRows - 1);
        const col = Phaser.Math.Between(4, this.config.gridCols - 1); // Right half
        
        // Check if spot is occupied
        if (!this.isSpotOccupied(row, col)) {
            // Pick random plant type
            const type = Phaser.Utils.Array.GetRandom(this.config.availablePlants);
            
            const x = GameConfig.gridStartX + col * GameConfig.gridSize + GameConfig.gridSize/2;
            const y = GameConfig.gridStartY + row * GameConfig.gridSize + GameConfig.gridSize/2;
            
            const plant = new Plant(this.scene, x, y, type);
            plant.gridPos = { row, col };
            this.scene.plants.add(plant);
        }
    }
    
    isSpotOccupied(row, col) {
        // Iterate plants to check grid pos
        let occupied = false;
        this.scene.plants.children.entries.forEach(plant => {
            if (plant.gridPos && plant.gridPos.row === row && plant.gridPos.col === col) {
                occupied = true;
            }
        });
        return occupied;
    }
}
