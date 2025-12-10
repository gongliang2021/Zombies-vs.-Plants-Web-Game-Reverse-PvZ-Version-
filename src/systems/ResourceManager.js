class ResourceManager {
    constructor(scene, initialAmount) {
        this.scene = scene;
        this.blood = initialAmount;
        this.uiText = null;
    }

    createUI() {
        // Create UI text for resources
        this.uiText = this.scene.add.text(20, 20, `Blood: ${this.blood}`, {
            fontSize: '32px',
            fill: '#ff0000',
            fontFamily: 'Arial',
            stroke: '#000000',
            strokeThickness: 4
        }).setScrollFactor(0).setDepth(100);
    }

    canAfford(cost) {
        return this.blood >= cost;
    }

    spend(amount) {
        if (this.canAfford(amount)) {
            this.blood -= amount;
            this.updateUI();
            return true;
        }
        return false;
    }

    add(amount) {
        this.blood += amount;
        this.updateUI();
    }

    updateUI() {
        if (this.uiText) {
            this.uiText.setText(`Blood: ${this.blood}`);
        }
    }
}
