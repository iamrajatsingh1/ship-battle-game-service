class Player {
    constructor(name, startX, endX, N) {
        this.name = name;
        this.startX = startX;
        this.endX = endX;
        this.N = N;
        this.ships = [];
        this.firedMissiles = new Set();
    }
    addShip(ship) {
        this.ships.push(ship);
    }
    fireMissile() {
        let x, y;
        do {
            x = Math.floor(Math.random() * this.N) + this.startX;
            y = Math.floor(Math.random() * this.N);
        } while (this.firedMissiles.has(`${x},${y}`));
        this.firedMissiles.add(`${x},${y}`);
        return { x, y };
    }
    receiveAttack(x, y) {
        for (const ship of this.ships) {
            if (ship.isHit(x, y)) {
                ship.destroy();
                return ship.id;
            }
        }
        return null;
    }
    allShipsDestroyed() {
        return this.ships.every(ship => ship.isDestroyed());
    }
}

module.exports = Player;