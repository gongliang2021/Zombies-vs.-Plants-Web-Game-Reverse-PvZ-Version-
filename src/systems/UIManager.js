class UIManager {
    constructor(scene) {
        this.scene = scene;
        this.selectedZombieType = null;
        this.buttons = [];
    }

    create() {
        // Draw bottom panel background
        const panelHeight = 100;
        const panelY = GameConfig.height - panelHeight;
        
        const bg = this.scene.add.rectangle(
            GameConfig.width / 2, 
            panelY + panelHeight/2, 
            GameConfig.width, 
            panelHeight, 
            GameConfig.colors.uiBackground
        ).setScrollFactor(0).setDepth(90);

        // Create Zombie spawn buttons
        let xOffset = 200;
        
        Object.keys(UnitConfig.zombies).forEach(key => {
            const zombieData = UnitConfig.zombies[key];
            
            const btnContainer = this.scene.add.container(xOffset, panelY + 50).setDepth(100);
            
            // Button bg
            const btnBg = this.scene.add.rectangle(0, 0, 80, 80, 0x666666)
                .setInteractive({ useHandCursor: true });
            
            // Zombie placeholder icon (colored rect)
            const icon = this.scene.add.rectangle(0, -10, 40, 40, zombieData.color);
            
            // Text info
            const nameText = this.scene.add.text(0, 15, zombieData.name, { fontSize: '12px', fill: '#fff' }).setOrigin(0.5);
            const costText = this.scene.add.text(0, 30, `${zombieData.cost}`, { fontSize: '14px', fill: '#ff0000', fontStyle: 'bold' }).setOrigin(0.5);
            
            btnContainer.add([btnBg, icon, nameText, costText]);
            
            // Interaction
            btnBg.on('pointerdown', () => {
                this.selectZombie(key, btnBg);
            });

            this.buttons.push({ key, bg: btnBg });
            
            xOffset += 120;
        });

        // Instructions
        this.scene.add.text(20, panelY + 30, "Select Zombie:", { fontSize: '18px', fill: '#fff' }).setDepth(100);
    }

    selectZombie(type, buttonBg) {
        // Deselect others
        this.buttons.forEach(btn => btn.bg.setFillStyle(0x666666));
        
        if (this.selectedZombieType === type) {
            // Toggle off
            this.selectedZombieType = null;
        } else {
            // Select new
            this.selectedZombieType = type;
            buttonBg.setFillStyle(0x88aa88); // Highlight
        }
    }

    getSelectedZombie() {
        return this.selectedZombieType;
    }
    
    resetSelection() {
        this.selectedZombieType = null;
        this.buttons.forEach(btn => btn.bg.setFillStyle(0x666666));
    }
}
