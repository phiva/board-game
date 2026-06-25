const Game = require('../game-engine/game');

const games = [];

exports.listGames = () => games;

exports.getGame = (id) => {
  return games.find(game => game.id === Number(id));
};

exports.createGame = (name) => {
  const game = new Game(name);

  games.push(game);

  return game;
};

exports.deleteGame = (id) => {
  const index = games.findIndex(
    game => game.id === Number(id)
  );

  if (index === -1) {
    return false;
  }

  games.splice(index, 1);

  return true;
};