const UnitConfig = {
    zombies: {
        normal: {
            name: 'Normal Zombie',
            cost: 50,
            hp: 100,
            speed: 30, // pixels per second
            damage: 10, // damage per second or per hit
            attackRate: 1000, // ms between attacks
            color: 0x5555aa, // Blueish
            width: 60,
            height: 90
        },
        buckethead: {
            name: 'Buckethead',
            cost: 125,
            hp: 300,
            speed: 20,
            damage: 10,
            attackRate: 1000,
            color: 0x888888, // Grey
            width: 65,
            height: 95
        }
    },
    plants: {
        peashooter: {
            name: 'Peashooter',
            hp: 100,
            damage: 20,
            attackRate: 1500,
            range: 800, // pixels
            color: 0x00aa00, // Green
            width: 60,
            height: 60,
            type: 'shooter'
        },
        wallnut: {
            name: 'Wallnut',
            hp: 400,
            damage: 0,
            attackRate: 0,
            color: 0xaa8855, // Brown
            width: 50,
            height: 70,
            type: 'defender'
        }
    },
    projectiles: {
        pea: {
            speed: 300,
            damage: 20,
            color: 0x00ff00,
            radius: 10
        }
    },
    resources: {
        bloodDrop: {
            value: 25,
            color: 0xff0000,
            radius: 15,
            lifetime: 10000 // ms before disappearing if not collected? or maybe they just fly
        }
    }
};
