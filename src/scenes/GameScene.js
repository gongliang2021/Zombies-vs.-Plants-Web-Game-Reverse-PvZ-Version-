class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        // Groups
        this.zombies = this.add.group({ runChildUpdate: true });
        this.plants = this.add.group({ runChildUpdate: true });
        this.projectiles = this.add.group({ runChildUpdate: true });
        
        // Background / Grid
        this.createGrid();
        
        // Systems
        this.resourceManager = new ResourceManager(this, GameConfig.initialResources);
        this.resourceManager.createUI();
        
        this.uiManager = new UIManager(this);
        this.uiManager.create();
        
        this.aiController = new AIController(this);
        
        // Initial Plants (from Level Config)
        this.initLevel();
        
        // Input for spawning
        this.input.on('pointerdown', (pointer) => {
            this.handleInput(pointer);
        });
        
        // Colliders
        this.physics.add.overlap(this.projectiles, this.zombies, this.handleProjectileHit, null, this);
        this.physics.add.overlap(this.zombies, this.plants, this.handleZombiePlantCombat, null, this);
    }
    
    update(time, delta) {
        this.aiController.update(time, delta);
        
        // Check Win Condition: No plants left?
        // Wait, AI spawns plants. So "No plants left" might happen between spawns.
        // But let's assume if player clears the board they win, or maybe after a certain wave?
        // Prompt: "清空所有植物 = 玩家胜利" (Clear all plants = Player Wins)
        // But AI spawns them.
        // Maybe AI stops spawning after some time?
        // Or maybe if the board is empty at any moment? 
        // If AI spawns every 5 seconds, and I kill the initial ones in 3 seconds, I win? 
        // That seems too easy.
        // Let's verify prompt: "单关卡MVP版本... 僵尸击败植物掉落血包... 植物由AI自动部署"
        // Maybe "Target plants defeated" is better? 
        // But prompt explicitly says "Clear all plants".
        // I will implement: If plants.count == 0 AND levelStarted == true -> WIN.
        // But AI spawns continuously.
        // Let's stick to "Clear all plants". Maybe the player is just faster than the AI.
        // Or maybe I should add a "Wave" system? 
        // Let's just stick to the prompt. If plants count is 0, win.
        // But I need to ensure at least 1 plant is spawned at start.
        
        if (this.plants.getLength() === 0 && this.hasGameStarted) {
             // Give a small buffer?
             // Actually, AI spawns initially.
             this.gameOver('win');
        }
    }
    
    createGrid() {
        // Draw grid for visualization
        const graphics = this.add.graphics();
        graphics.lineStyle(2, GameConfig.colors.gridLines);
        
        for (let r = 0; r < GameConfig.rows; r++) {
            for (let c = 0; c < GameConfig.cols; c++) {
                const x = GameConfig.gridStartX + c * GameConfig.gridSize;
                const y = GameConfig.gridStartY + r * GameConfig.gridSize;
                
                const rect = new Phaser.Geom.Rectangle(x, y, GameConfig.gridSize, GameConfig.gridSize);
                graphics.strokeRectShape(rect);
                
                // Color zones
                if (c < 4) {
                    // Zombie spawn zone
                    graphics.fillStyle(GameConfig.colors.zombieZone, 0.3);
                } else {
                    // Plant zone
                    graphics.fillStyle(GameConfig.colors.plantZone, 0.3);
                }
                graphics.fillRectShape(rect);
            }
        }
    }
    
    initLevel() {
        // Spawn initial plants
        const level = LevelConfig.level1;
        for (let i = 0; i < level.initialPlants; i++) {
            this.aiController.spawnPlant();
        }
        
        this.time.delayedCall(1000, () => {
             this.hasGameStarted = true;
        });
    }
    
    handleInput(pointer) {
        // Check if clicked on grid
        // Ignore clicks on UI (bottom panel)
        if (pointer.y > GameConfig.height - 150) return;
        
        const selectedZombie = this.uiManager.getSelectedZombie();
        if (!selectedZombie) return;
        
        // Check cost
        const cost = UnitConfig.zombies[selectedZombie].cost;
        if (!this.resourceManager.canAfford(cost)) {
            // Feedback?
            console.log("Not enough blood");
            return;
        }
        
        // Calculate Grid Pos
        const col = Math.floor((pointer.x - GameConfig.gridStartX) / GameConfig.gridSize);
        const row = Math.floor((pointer.y - GameConfig.gridStartY) / GameConfig.gridSize);
        
        // Check valid bounds
        if (row < 0 || row >= GameConfig.rows || col < 0 || col >= GameConfig.cols) return;
        
        // Check valid spawn zone (Left side only?)
        // Prompt: "左侧为玩家操作区和僵尸生成点" (Left side is player area and zombie spawn point)
        // Let's restrict to cols 0-3
        if (col > 3) {
            console.log("Cannot spawn in plant territory");
            return;
        }
        
        // Spawn
        const x = GameConfig.gridStartX + col * GameConfig.gridSize + GameConfig.gridSize/2;
        const y = GameConfig.gridStartY + row * GameConfig.gridSize + GameConfig.gridSize/2;
        
        const zombie = new Zombie(this, x, y, selectedZombie);
        this.zombies.add(zombie);
        
        this.resourceManager.spend(cost);
        this.uiManager.resetSelection();
    }
    
    handleProjectileHit(projectile, zombie) {
        if (projectile.active && zombie.active) {
            projectile.hit(zombie);
        }
    }
    
    handleZombiePlantCombat(zombie, plant) {
        if (zombie.active && plant.active) {
            // Zombie attacks plant
            // Stop zombie movement? handled in Zombie update
            zombie.isAttacking = true;
            zombie.target = plant;
        }
    }
    
    gameOver(result) {
        this.scene.start('GameOverScene', { result });
    }
}
