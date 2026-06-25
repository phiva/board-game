const express = require('express');

const router = express.Router();

const gameController = require('../controllers/games.controller');

router.get('/', gameController.listGames);

router.get('/:id', gameController.getGame);

router.post('/', gameController.createGame);

router.delete('/:id', gameController.deleteGame);

module.exports = router;