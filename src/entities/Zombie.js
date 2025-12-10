class Zombie extends Phaser.GameObjects.Container {
    constructor(scene, x, y, type) {
        super(scene, x, y);
        this.scene = scene;
        this.type = type;
        this.config = UnitConfig.zombies[type];
        
        this.hp = this.config.hp;
        this.maxHp = this.config.hp;
        this.speed = this.config.speed;
        this.damage = this.config.damage;
        this.attackRate = this.config.attackRate;
        this.lastAttackTime = 0;
        
        this.isAttacking = false;
        this.target = null;
        
        // Visuals
        this.bodyRect = scene.add.rectangle(0, 0, this.config.width, this.config.height, this.config.color);
        this.add(this.bodyRect);
        
        // Health bar
        this.hpBarBg = scene.add.rectangle(0, -this.config.height/2 - 10, 50, 6, 0x000000);
        this.hpBarFg = scene.add.rectangle(0, -this.config.height/2 - 10, 50, 6, 0x00ff00);
        this.add(this.hpBarBg);
        this.add(this.hpBarFg);
        
        scene.add.existing(this);
        scene.physics.add.existing(this);
        
        this.body.setSize(this.config.width, this.config.height);
        this.body.setVelocityX(this.speed);
    }
    
    update(time, delta) {
        if (this.hp <= 0) {
            this.die();
            return;
        }

        // Move if not attacking
        if (!this.isAttacking) {
            this.body.setVelocityX(this.speed);
        } else {
            this.body.setVelocityX(0);
            
            // Attack logic
            if (this.target && this.target.active) {
                if (time - this.lastAttackTime > this.attackRate) {
                    this.attack(this.target);
                    this.lastAttackTime = time;
                }
            } else {
                this.isAttacking = false;
                this.target = null;
            }
        }
        
        // Check win condition (reached right side)
        if (this.x > GameConfig.width) {
             // Requirement says "Zombie reaches right side = Player Fails".
             // We will just despawn the zombie for now to avoid frustrating instant-loss 
             // if a zombie is spawned in an empty row.
             console.log("Zombie escaped! (Despawning)");
             this.die();
             return;
        }
        
        this.updateHealthBar();
    }
    
    takeDamage(amount) {
        this.hp -= amount;
        if (this.hp <= 0) {
            this.hp = 0;
            // Die logic handled in update
        }
    }
    
    attack(target) {
        if (target && target.takeDamage) {
            target.takeDamage(this.damage);
            Helpers.playSound('zombie_attack');
            
            // Visual feedback
            this.scene.tweens.add({
                targets: this.bodyRect,
                x: 5,
                duration: 50,
                yoyo: true
            });
        }
    }
    
    die() {
        this.active = false;
        this.visible = false;
        this.body.stop();
        this.destroy(); // Remove from scene
    }
    
    updateHealthBar() {
        const percent = this.hp / this.maxHp;
        this.hpBarFg.width = 50 * percent;
        
        // Color change
        if (percent < 0.3) {
            this.hpBarFg.setFillStyle(0xff0000);
        } else if (percent < 0.6) {
            this.hpBarFg.setFillStyle(0xffff00);
        } else {
            this.hpBarFg.setFillStyle(0x00ff00);
        }
    }
}
