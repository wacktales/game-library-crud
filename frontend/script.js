const API_URL = "http://127.0.0.1:8000/api/games/";

const form = document.getElementById("gameForm");
const gamesDiv = document.getElementById("games");

let editingId = null;

async function loadGames() {
    const response = await fetch(API_URL);
    const games = await response.json();

    gamesDiv.innerHTML = "";

    games.forEach(game => {
        gamesDiv.innerHTML += `
            <div class="game">
                <h3>${game.title}</h3>
                <p><strong>Developer:</strong> ${game.developer}</p>
                <p><strong>Platform:</strong> ${game.platform}</p>
                <p><strong>Genre:</strong> ${game.genre}</p>
                <p><strong>Status:</strong> ${game.status}</p>

                <button onclick="editGame(${game.id})">Edit</button>
                <button onclick="deleteGame(${game.id})">Delete</button>
            </div>
        `;
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const game = {
        title: document.getElementById("title").value,
        developer: document.getElementById("developer").value,
        platform: document.getElementById("platform").value,
        genre: document.getElementById("genre").value,
        status: document.getElementById("status").value
    };

    if (editingId === null) {
        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(game)
        });
    } else {
        await fetch(API_URL + editingId + "/", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(game)
        });

        editingId = null;
        form.querySelector("button").textContent = "Add Game";
    }

    form.reset();
    loadGames();
});

async function editGame(id) {
    const response = await fetch(API_URL + id + "/");
    const game = await response.json();

    document.getElementById("title").value = game.title;
    document.getElementById("developer").value = game.developer;
    document.getElementById("platform").value = game.platform;
    document.getElementById("genre").value = game.genre;
    document.getElementById("status").value = game.status;

    editingId = id;
    form.querySelector("button").textContent = "Update Game";
}

async function deleteGame(id) {
    await fetch(API_URL + id + "/", {
        method: "DELETE"
    });

    loadGames();
}

loadGames();