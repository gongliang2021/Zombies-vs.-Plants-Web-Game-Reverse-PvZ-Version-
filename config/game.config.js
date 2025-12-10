const GameConfig = {
    width: 1024,
    height: 768,
    gridSize: 100, // Size of each tile
    rows: 5,
    cols: 9,
    fps: 60,
    marginTop: 150, // Top UI area
    marginLeft: 100, // Left zombie spawn area
    
    // Grid offsets to center the play area
    gridStartX: 120, 
    gridStartY: 160,

    backgroundColor: '#3a7d3a', // Grass green
    
    initialResources: 150, // Initial blood
    
    colors: {
        uiBackground: 0x333333,
        uiText: '#ffffff',
        gridLines: 0x2a5d2a,
        plantZone: 0x2d6d2d,
        zombieZone: 0x4a3d3d
    }
};
