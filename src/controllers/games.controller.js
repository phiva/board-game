const gameService = require('../services/game.service');

exports.listGames = (req, res) => {
  const games = gameService.listGames();

  res.json(games);
};

exports.getGame = (req, res) => {
  const game = gameService.getGame(req.params.id);

  if (!game) {
    return res.status(404).json({
      error: 'Partida não encontrada'
    });
  }

  res.json(game);
};

exports.createGame = (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({
      error: 'Nome do jogo é obrigatório'
    });
  }

  const game = gameService.createGame(name);

  res.status(201).json(game);
};

exports.deleteGame = (req, res) => {
  const removed = gameService.deleteGame(req.params.id);

  if (!removed) {
    return res.status(404).json({
      error: 'Partida não encontrada'
    });
  }

  res.status(204).send();
};