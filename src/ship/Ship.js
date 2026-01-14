class Ship {
    constructor(id, size, startX, startY) {
        this.id = id;
        this.size = size;
        this.cells = new Set();

        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
                this.cells.add(`${startX + i},${startY + j}`);
            }
        }
    }

    isHit(x, y) {
        return this.cells.has(`${x},${y}`);
    }

    destroy (){
        this.cells.clear();
    }
    isDestroyed() {
        return this.cells.size === 0;
    }
}

module.exports = Ship;