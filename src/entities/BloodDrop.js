class BloodDrop extends Phaser.GameObjects.Arc {
    constructor(scene, x, y) {
        const config = UnitConfig.resources.bloodDrop;
        super(scene, x, y, config.radius, 0, 360, false, config.color);
        
        this.scene = scene;
        this.value = config.value;
        
        this.setInteractive();
        
        scene.add.existing(this);
        
        // Float animation
        this.scene.tweens.add({
            targets: this,
            y: y - 10,
            duration: 1000,
            yoyo: true,
            repeat: -1
        });
        
        this.on('pointerdown', () => {
            this.collect();
        });
        
        // Auto collect after lifetime? Or just sit there?
        // Requirement: "Blood packs can accumulate in the resource area"
        // "Player clicks zombie button + clicks map to summon"
        // "Zombie defeats plant -> drops blood -> flies to resource area"
        // So maybe it automatically flies?
        // Prompt says "Blood pack flies to resource area (visual feedback)".
        // It doesn't explicitly say "Player must click blood". 
        // PvZ usually requires clicking sun. Reverse PvZ usually implies similar mechanics.
        // But "Flies to resource area" usually happens AFTER collection or automatically.
        // I'll make it click to collect, then it flies.
        
        // Actually, let's auto-collect for easier gameplay in MVP, or click.
        // Prompt: "Zombie defeats plant -> drop blood -> flies to resource area".
        // This phrasing suggests automatic behavior upon drop.
        // But let's check: "Blood packs can accumulate in resource area" might mean the COUNTER accumulates.
        // I will make it clickable, but also auto-collect if the player is lazy? No, click is better for engagement.
        // Let's implement Click -> Fly -> Add Resource.
    }
    
    collect() {
        this.disableInteractive();
        Helpers.playSound('collect_blood');
        
        // Fly to top left (Resource UI position approx 20, 20)
        this.scene.tweens.add({
            targets: this,
            x: 20,
            y: 20,
            duration: 500,
            onComplete: () => {
                this.scene.resourceManager.add(this.value);
                this.destroy();
            }
        });
    }
}
