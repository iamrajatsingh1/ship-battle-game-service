class Board {
    constructor(N) {
        this.N = N;
        this.grid = Array.from({ length: N }, () => Array(N).fill('X'));
    }

    placeShip(player, ship) {
        const symbol = player === 'A' ? 'A' : 'B';
        for (const cell of ship.cells) {
            const [x, y] = cell.split(',').map(Number);
            this.grid[x][y] = `${symbol}_${ship.id}`; // Mark ship position
        }
    }

    display() {
        console.log("Battlefield view:");
        for (let i = 0; i < this.N; i++) {
            console.log(this.grid[i].map(cell => cell || 'X').join(' '));
            console.log('\n');
        }
    }
}
module.exports = Board;