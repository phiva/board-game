class Game {
  constructor(name) {
    this.id = Date.now();
    this.name = name;
    this.players = [];
    this.status = 'waiting';
    this.createdAt = new Date();
  }

  addPlayer(playerName) {
    this.players.push(playerName);
  }

  start() {
    this.status = 'started';
  }

  finish() {
    this.status = 'finished';
  }
}

module.exports = Game;