const Game = require('./src/game/Game');

const game = new Game(6);
console.log('Game instance created:', game);

game.initGame();
game.addShip("SHIP_1", 2, 1, 5, 4, 4);
// game.addShip("SHIP_2", 2, 2, 2, 6, 2);
game.viewBattlefield();
game.startGame();