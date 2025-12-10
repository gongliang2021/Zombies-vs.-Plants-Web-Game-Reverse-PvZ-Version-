class Projectile extends Phaser.GameObjects.Arc {
    constructor(scene, x, y, target) {
        const config = UnitConfig.projectiles.pea;
        super(scene, x, y, config.radius, 0, 360, false, config.color);
        
        this.scene = scene;
        this.config = config;
        this.target = target;
        
        scene.add.existing(this);
        scene.physics.add.existing(this);
        
        // Shoot left
        this.body.setVelocityX(-this.config.speed);
        
        // Cleanup after some time if missed
        this.scene.time.delayedCall(3000, () => {
            if (this.active) this.destroy();
        });
    }
    
    update() {
        // Collision handled by Physics overlap in main scene or CollisionSystem
    }
    
    hit(zombie) {
        if (zombie.active) {
            zombie.takeDamage(this.config.damage);
        }
        this.destroy();
    }
}
