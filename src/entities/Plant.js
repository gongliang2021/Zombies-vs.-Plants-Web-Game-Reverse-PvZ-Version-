class Plant extends Phaser.GameObjects.Container {
    constructor(scene, x, y, type) {
        super(scene, x, y);
        this.scene = scene;
        this.type = type;
        this.config = UnitConfig.plants[type];
        
        this.hp = this.config.hp;
        this.maxHp = this.config.hp;
        this.damage = this.config.damage;
        this.attackRate = this.config.attackRate;
        this.range = this.config.range || 0;
        this.lastAttackTime = 0;
        
        // Visuals
        this.bodyRect = scene.add.rectangle(0, 0, this.config.width, this.config.height, this.config.color);
        this.add(this.bodyRect);
        
        // Health bar
        this.hpBarBg = scene.add.rectangle(0, -this.config.height/2 - 10, 50, 6, 0x000000);
        this.hpBarFg = scene.add.rectangle(0, -this.config.height/2 - 10, 50, 6, 0x00ff00);
        this.add(this.hpBarBg);
        this.add(this.hpBarFg);
        
        scene.add.existing(this);
        scene.physics.add.existing(this, true); // Static body
        
        this.body.setSize(this.config.width, this.config.height);
    }
    
    update(time, delta) {
        if (this.hp <= 0) {
            this.die();
            return;
        }
        
        if (this.config.type === 'shooter') {
            if (time - this.lastAttackTime > this.attackRate) {
                this.tryShoot(time);
            }
        }
        
        this.updateHealthBar();
    }
    
    tryShoot(time) {
        // Check for zombies in range (simple check: any zombie in same row)
        // Ideally handled by a system, but can do simple check here
        // We need access to zombie group. passed via scene or registry
        const zombies = this.scene.zombies;
        if (!zombies) return;
        
        let target = null;
        let minDist = this.range;
        
        zombies.children.entries.forEach(zombie => {
            if (!zombie.active) return;
            
            // Check row alignment (approximate)
            if (Math.abs(zombie.y - this.y) < 50) {
                 // Check if zombie is to the left (plants are on right, zombies come from left)
                 // Actually map says: "Left is player/zombie spawn, Right is plant defense"
                 // Zombies move Left -> Right.
                 // So Plants shoot to the LEFT.
                 if (zombie.x < this.x && (this.x - zombie.x) <= this.range) {
                     if ((this.x - zombie.x) < minDist) {
                         minDist = this.x - zombie.x;
                         target = zombie;
                     }
                 }
            }
        });
        
        if (target) {
            this.shoot(target);
            this.lastAttackTime = time;
        }
    }
    
    shoot(target) {
        // Create projectile
        new Projectile(this.scene, this.x - 30, this.y, target);
        Helpers.playSound('shoot');
    }
    
    takeDamage(amount) {
        this.hp -= amount;
        if (this.hp <= 0) {
            this.hp = 0;
            // Die logic in update
        }
    }
    
    die() {
        // Drop blood
        new BloodDrop(this.scene, this.x, this.y);
        
        this.active = false;
        this.visible = false;
        this.destroy();
    }

    updateHealthBar() {
        const percent = this.hp / this.maxHp;
        this.hpBarFg.width = 50 * percent;
        
        if (percent < 0.3) {
            this.hpBarFg.setFillStyle(0xff0000);
        } else if (percent < 0.6) {
            this.hpBarFg.setFillStyle(0xffff00);
        } else {
            this.hpBarFg.setFillStyle(0x00ff00);
        }
    }
}
