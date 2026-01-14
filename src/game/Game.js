const Player = require("../player/Player");
const Ship = require("../ship/Ship");
const Board = require("./Board");

class Game {
    constructor(N) {
        this.N = N;
        this.playerA = new Player('A', 0, N / 2 - 1, N);
        this.playerB = new Player('B', N / 2, N - 1, N);
        this.currentPlayer = this.playerA;
        this.opponentPlayer = this.playerB;
    }

    initGame() {
        console.log(`Game initialized with ${this.currentPlayer.name}. Battlefield created of size ${this.N}x${this.N}`);
        // this.viewBattlefield();
    }

    addShip(id, size, ax, ay, bx, by) {
        const shipA = new Ship(id, size, ax, ay);
        const shipB = new Ship(id, size, bx, by);
        this.playerA.addShip(shipA);
        this.playerB.addShip(shipB);
        console.log(`Ship added in A: ${JSON.stringify(shipA)}`);
        console.log(`Ship added in B: ${JSON.stringify(shipB)}`);
    }

    switchTurn() {
        [this.currentPlayer, this.opponentPlayer] = [this.opponentPlayer, this.currentPlayer];
        console.log(`Turn switched. Current player is now ${this.currentPlayer.name}.`);
    }

    viewBattlefield() {
        console.log('Current battlefield:');
        const GameBoard = new Board(this.N);

        for (const ship of this.playerA.ships) {
            GameBoard.placeShip('A', ship);
        }

        for (const ship of this.playerB.ships) {
            GameBoard.placeShip('B', ship);
        }
        GameBoard.display();
    }

    startGame() {
        console.log('Game started! Let the battle begin!');

        while (true) {
            const attackCoord = this.currentPlayer.fireMissile();
            const hitShipId = this.opponentPlayer.receiveAttack(attackCoord.x, attackCoord.y);
            console.log(`${this.currentPlayer.name} fires a missile at (${attackCoord.x}, ${attackCoord.y})`);
            this.viewBattlefield();
            if (hitShipId) {
                console.log(`${this.currentPlayer.name}'s turn : Missiles Hit! ${this.opponentPlayer.name}'s ship ${hitShipId} was hit.`);
            }
            if (this.opponentPlayer.allShipsDestroyed()) {
                console.log(`${this.currentPlayer.name} wins! All ships destroyed of ${this.opponentPlayer.name}.`);
                break;
            }
            else {
                console.log(`${this.currentPlayer.name}'s turn : Missiles Missed! ${this.opponentPlayer.name}'s ships are safe.`);
            }
            this.switchTurn();
        }
    }
}

module.exports = Game;