const form = document.getElementById('gameForm');
const list = document.getElementById('gamesList');

async function loadGames() {
  const response = await fetch('/api/games');

  const games = await response.json();

  list.innerHTML = '';

  games.forEach(game => {
    const li = document.createElement('li');

    li.innerHTML = `
      <strong>${game.name}</strong>
      <br>
      Status: ${game.status}
    `;

    list.appendChild(li);
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name =
    document.getElementById('gameName').value;

  await fetch('/api/games', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name })
  });

  form.reset();

  loadGames();
});

loadGames();