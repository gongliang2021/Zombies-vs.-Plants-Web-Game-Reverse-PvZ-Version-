const Helpers = {
    // Simple AABB collision check
    checkOverlap: (spriteA, spriteB) => {
        const boundsA = spriteA.getBounds();
        const boundsB = spriteB.getBounds();
        return Phaser.Geom.Intersects.RectangleToRectangle(boundsA, boundsB);
    },
    
    // Get grid coordinates from pixel position
    getGridPos: (x, y) => {
        // Logic to convert pixel to grid row/col if needed
        // For now, returning placeholder
        return { row: 0, col: 0 };
    },

    // Sound Placeholder
    playSound: (key) => {
        // console.log(`Playing sound: ${key}`);
        // In real impl: scene.sound.play(key);
    }
};
