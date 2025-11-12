const API_URL = "https://api.jikan.moe/v4/top/anime?type=ona";

const select = document.getElementById("animeSelect");
const tableBody = document.getElementById("animeTableBody");
let animeList = [];


function animarFilas() {
    const filas = document.querySelectorAll("tbody tr");
    filas.forEach((fila, i) => {
        fila.style.opacity = 0;
        setTimeout(() => {
            fila.style.transition = "opacity 0.4s ease";
            fila.style.opacity = 1;
        }, i * 80);
    });
}


function mostrarTabla(animes) {
    tableBody.innerHTML = "";

    if (!animes || animes.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" class="loading">No se encontraron animes</td></tr>`;
        return;
    }

    animes.forEach(anime => {
        const fila = document.createElement("tr");
        fila.classList.add("fila-anime");
        fila.innerHTML = `
            <td>${anime.title_english || "No disponible"}</td>
            <td>${anime.title_japanese || "No disponible"}</td>
            <td><img src="${anime.images?.jpg?.image_url || 'https://via.placeholder.com/80'}" alt="${anime.title}"></td>
            <td>${anime.episodes || "N/A"}</td>
            <td>${anime.duration || "N/A"}</td>
        `;
        tableBody.appendChild(fila);
    });

    animarFilas();
}


function mostrarCargando() {
    tableBody.innerHTML = `
        <tr>
            <td colspan="5" class="loading">
                <div class="spinner"></div>
                <p>Cargando animes...</p>
            </td>
        </tr>
    `;
}


async function cargarAnimes() {
    mostrarCargando();

    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        animeList = data.data;

        
        select.innerHTML = '<option value="">Mostrar todos los animes</option>';
        animeList.forEach(anime => {
            const option = document.createElement("option");
            option.value = anime.mal_id;
            option.textContent = anime.title;
            select.appendChild(option);
        });

        
        mostrarTabla(animeList);

    } catch (error) {
        console.error("Error al cargar los animes:", error);
        tableBody.innerHTML = `<tr><td colspan="5" class="loading">Error al obtener los datos</td></tr>`;
    }
}


select.addEventListener("change", () => {
    const idSeleccionado = parseInt(select.value);

    
    if (!idSeleccionado) {
        mostrarTabla(animeList);
        return;
    }

    
    const animeSeleccionado = animeList.find(a => a.mal_id === idSeleccionado);
    mostrarTabla([animeSeleccionado]);
});


document.addEventListener("DOMContentLoaded", cargarAnimes);