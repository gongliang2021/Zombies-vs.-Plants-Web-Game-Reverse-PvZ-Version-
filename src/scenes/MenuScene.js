class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const cx = this.cameras.main.centerX;
        const cy = this.cameras.main.centerY;

        this.add.text(cx, cy - 100, 'Reverse PvZ: Zombie Assault', {
            fontSize: '48px',
            fill: '#fff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        const startBtn = this.add.rectangle(cx, cy + 50, 200, 60, 0x44aa44).setInteractive({ useHandCursor: true });
        const startText = this.add.text(cx, cy + 50, 'START GAME', {
            fontSize: '24px',
            fill: '#fff'
        }).setOrigin(0.5);

        startBtn.on('pointerdown', () => {
            this.scene.start('GameScene');
        });
        
        // Hover effect
        startBtn.on('pointerover', () => startBtn.setFillStyle(0x66cc66));
        startBtn.on('pointerout', () => startBtn.setFillStyle(0x44aa44));
        
        // Instructions
        this.add.text(cx, cy + 150, 'Instructions:\n1. Select Zombie from bottom panel\n2. Click on LEFT side of map to spawn\n3. Clear all plants to win!', {
            fontSize: '18px',
            fill: '#ccc',
            align: 'center'
        }).setOrigin(0.5);
    }
}
