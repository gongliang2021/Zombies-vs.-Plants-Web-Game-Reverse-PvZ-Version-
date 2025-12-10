const LevelConfig = {
    level1: {
        id: 1,
        name: "Level 1: First Assault",
        targetPlantsDefeated: 10, // Not used in current victory condition but good to have
        winCondition: 'clear_plants', // or 'survival_time'
        initialPlants: 3, // Start with some plants
        plantSpawnInterval: 5000, // New plant every 5 seconds
        availablePlants: ['peashooter', 'wallnut'],
        gridRows: 5,
        gridCols: 9
    }
};
