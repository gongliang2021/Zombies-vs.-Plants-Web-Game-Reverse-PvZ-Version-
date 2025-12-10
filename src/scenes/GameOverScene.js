class GameOverScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameOverScene' });
    }
    
    init(data) {
        this.result = data.result || 'win'; // 'win' or 'lose'
    }

    create() {
        const cx = this.cameras.main.centerX;
        const cy = this.cameras.main.centerY;
        
        const message = this.result === 'win' ? 'VICTORY!' : 'DEFEAT!';
        const color = this.result === 'win' ? '#00ff00' : '#ff0000';

        this.add.text(cx, cy - 100, message, {
            fontSize: '64px',
            fill: color,
            fontStyle: 'bold',
            stroke: '#000',
            strokeThickness: 6
        }).setOrigin(0.5);
        
        if (this.result === 'win') {
             this.add.text(cx, cy, 'All plants destroyed!', { fontSize: '24px', fill: '#fff' }).setOrigin(0.5);
        } else {
             this.add.text(cx, cy, 'The plants were too strong...', { fontSize: '24px', fill: '#fff' }).setOrigin(0.5);
        }

        const restartBtn = this.add.rectangle(cx, cy + 100, 200, 60, 0x4444aa).setInteractive({ useHandCursor: true });
        const restartText = this.add.text(cx, cy + 100, 'PLAY AGAIN', {
            fontSize: '24px',
            fill: '#fff'
        }).setOrigin(0.5);

        restartBtn.on('pointerdown', () => {
            this.scene.start('GameScene');
        });
    }
}
