const container = document.getElementById("card-container");

const options = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Key': '4dba541f4emsh8a4495696be813ap1a0e5ejsn4ead683cfacf',
    'X-RapidAPI-Host': 'netflix54.p.rapidapi.com'
  }
};

fetch('https://netflix54.p.rapidapi.com/season/episodes/?ids=80077209%2C80117715&offset=0&limit=25&lang=en', options)
  .then(response => response.json())
  .then(data => {
    const seasons = data;

    seasons.forEach(season => {
      const episodes = season.episodes.slice(0, 20); // Limita a 20 episodios

      episodes.forEach(episode => {
        const col = document.createElement('div');
        col.className = 'col-md-4 col-sm-6 mb-4';

        const imageUrl = episode.interestingMoment?._342x192?.webp?.value?.url || 'https://via.placeholder.com/342x192';

        col.innerHTML = `
          <div class="card h-100 bg-light text-dark shadow">
            <img src="${imageUrl}" class="card-img-top" alt="${episode.title}">
            <div class="card-body">
              <h5 class="card-title">${episode.title}</h5>
              <p class="card-text"><strong>Duración:</strong> ${Math.round(episode.displayRuntime / 60)} min</p>
              <p class="card-text"><strong>Descripción:</strong> ${episode.contextualSynopsis?.text || 'Sin descripción disponible'}</p>
              <p class="card-text"><strong>Temporada:</strong> ${episode.summary.season}, Episodio ${episode.summary.episode}</p>
            </div>
          </div>
        `;

        container.appendChild(col);
      });
    });
  })
  .catch(err => {
    container.innerHTML = `<p class="text-danger">Error al cargar episodios: ${err.message}</p>`;
    console.error(err);
  });