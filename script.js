/* ================================================
   CineMatch — Movie Recommendation System
   script.js
   ================================================ */

/* ── MOVIE DATA ── */
const movies = [
  {
    id: 1, title: "Inception", year: 2010, genre: "Sci-Fi", rating: 8.8,
    director: "Christopher Nolan", cast: "Leonardo DiCaprio, Joseph Gordon-Levitt",
    plot: "A skilled thief who steals secrets from the subconscious must plant an idea into a CEO's mind — the ultimate impossible job.",
    emoji: "🌀", badge: "TOP PICK"
  },
  {
    id: 2, title: "The Dark Knight", year: 2008, genre: "Action", rating: 9.0,
    director: "Christopher Nolan", cast: "Christian Bale, Heath Ledger",
    plot: "When the Joker emerges from chaos and plunges Gotham into anarchy, Batman must confront limits he didn't know he had.",
    emoji: "🦇", badge: "CLASSIC"
  },
  {
    id: 3, title: "Parasite", year: 2019, genre: "Thriller", rating: 8.5,
    director: "Bong Joon-ho", cast: "Song Kang-ho, Choi Woo-shik",
    plot: "A poor family schemes to become employed by a wealthy household — until an unexpected turn shatters everything.",
    emoji: "🏠", badge: "OSCAR WINNER"
  },
  {
    id: 4, title: "Interstellar", year: 2014, genre: "Sci-Fi", rating: 8.6,
    director: "Christopher Nolan", cast: "Matthew McConaughey, Anne Hathaway",
    plot: "A team of explorers travels through a wormhole in space in an attempt to ensure humanity's survival.",
    emoji: "🌌"
  },
  {
    id: 5, title: "Pulp Fiction", year: 1994, genre: "Drama", rating: 8.9,
    director: "Quentin Tarantino", cast: "John Travolta, Uma Thurman",
    plot: "The lives of two mob hitmen, a boxer, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    emoji: "💼", badge: "CULT CLASSIC"
  },
  {
    id: 6, title: "The Shawshank Redemption", year: 1994, genre: "Drama", rating: 9.3,
    director: "Frank Darabont", cast: "Tim Robbins, Morgan Freeman",
    plot: "Two imprisoned men bond over years, finding solace and eventual redemption through decency.",
    emoji: "🔑"
  },
  {
    id: 7, title: "Get Out", year: 2017, genre: "Horror", rating: 7.7,
    director: "Jordan Peele", cast: "Daniel Kaluuya, Allison Williams",
    plot: "A young African-American man visits his white girlfriend's parents for a weekend that reveals increasingly disturbing secrets.",
    emoji: "👁️"
  },
  {
    id: 8, title: "Toy Story", year: 1995, genre: "Animation", rating: 8.3,
    director: "John Lasseter", cast: "Tom Hanks, Tim Allen",
    plot: "A cowboy doll is profoundly threatened and jealous when a new spaceman figure supplants him as top toy.",
    emoji: "🤠", badge: "PIONEERING"
  },
  {
    id: 9, title: "La La Land", year: 2016, genre: "Romance", rating: 8.0,
    director: "Damien Chazelle", cast: "Ryan Gosling, Emma Stone",
    plot: "A pianist and an aspiring actress fall in love while pursuing their dreams in Los Angeles.",
    emoji: "🎷"
  },
  {
    id: 10, title: "The Hangover", year: 2009, genre: "Comedy", rating: 7.7,
    director: "Todd Phillips", cast: "Bradley Cooper, Zach Galifianakis",
    plot: "Three buddies wake up from a bachelor party night with no memory — and the groom is missing.",
    emoji: "🎲"
  },
  {
    id: 11, title: "Avengers: Endgame", year: 2019, genre: "Action", rating: 8.4,
    director: "Russo Brothers", cast: "Robert Downey Jr., Chris Evans",
    plot: "After Thanos erases half the universe, the Avengers reunite for one last mission to undo the devastation.",
    emoji: "⚡", badge: "BLOCKBUSTER"
  },
  {
    id: 12, title: "Hereditary", year: 2018, genre: "Horror", rating: 7.3,
    director: "Ari Aster", cast: "Toni Collette, Alex Wolff",
    plot: "After the death of their secretive grandmother, a family unravels cryptic and terrifying secrets.",
    emoji: "🏚️"
  },
  {
    id: 13, title: "Marriage Story", year: 2019, genre: "Drama", rating: 7.9,
    director: "Noah Baumbach", cast: "Adam Driver, Scarlett Johansson",
    plot: "A couple's cross-country marriage breakdown is observed through the eyes of both husband and wife.",
    emoji: "💔"
  },
  {
    id: 14, title: "Spider-Man: Into the Spider-Verse", year: 2018, genre: "Animation", rating: 8.4,
    director: "Bob Persichetti", cast: "Shameik Moore, Jake Johnson",
    plot: "Miles Morales becomes Spider-Man and meets alternate-universe versions of the hero.",
    emoji: "🕷️", badge: "ANIMATED MARVEL"
  },
  {
    id: 15, title: "Knives Out", year: 2019, genre: "Thriller", rating: 7.9,
    director: "Rian Johnson", cast: "Daniel Craig, Ana de Armas",
    plot: "A detective investigates the death of a patriarch of an eccentric, combative family.",
    emoji: "🔪"
  },
  {
    id: 16, title: "Everything Everywhere All at Once", year: 2022, genre: "Sci-Fi", rating: 7.8,
    director: "Daniels", cast: "Michelle Yeoh, Ke Huy Quan",
    plot: "An aging Chinese immigrant is swept up in a multiverse adventure to save existence.",
    emoji: "🌈", badge: "A24 GEM"
  }
];

/* ── SIMILAR MOVIE MAP ── */
/* Key = movie id, Value = array of similar movie ids */
const similarMap = {
  1:  [4, 2, 16],
  2:  [11, 1, 4],
  3:  [15, 5, 13],
  4:  [1, 2, 16],
  5:  [3, 6, 13],
  6:  [5, 13, 3],
  7:  [12, 3, 15],
  8:  [14, 9, 10],
  9:  [13, 6, 5],
  10: [9, 8, 11],
  11: [2, 4, 1],
  12: [7, 3, 15],
  13: [6, 5, 9],
  14: [8, 11, 16],
  15: [3, 7, 12],
  16: [1, 4, 14]
};

/* ── STATE ── */
let currentGenre  = 'All';
let currentSearch = '';

/* ── RENDER MOVIES ── */
function renderMovies(list) {
  const grid  = document.getElementById('moviesGrid');
  const empty = document.getElementById('emptyState');

  document.getElementById('movieCount').textContent = `${list.length} titles`;

  if (list.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';

  grid.innerHTML = list.map(m => `
    <div class="movie-card" onclick="openModal(${m.id})">
      <div class="poster-placeholder">
        <span>${m.emoji}</span>
        ${m.badge ? `<div class="movie-badge">${m.badge}</div>` : ''}
      </div>
      <div class="movie-info">
        <div class="movie-title">${m.title}</div>
        <div class="movie-meta">
          <div class="movie-year">${m.year}</div>
          <div class="movie-rating">★ ${m.rating}</div>
        </div>
        <div class="movie-genre">${m.genre}</div>
      </div>
    </div>
  `).join('');
}

/* ── FILTER BY GENRE ── */
function filterGenre(genre, btn) {
  currentGenre  = genre;
  currentSearch = '';

  document.getElementById('searchInput').value = '';
  document.querySelectorAll('.genre-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.getElementById('sectionHeading').textContent =
    genre === 'All' ? 'Recommended For You' : `${genre} Movies`;

  applyFilters();
}

/* ── HANDLE SEARCH ── */
function handleSearch() {
  const rawValue = document.getElementById('searchInput').value;
  currentSearch  = rawValue.toLowerCase().trim();

  // Reset genre filter to All
  document.querySelectorAll('.genre-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.genre-btn').classList.add('active');
  currentGenre = 'All';

  document.getElementById('sectionHeading').textContent =
    currentSearch ? `Results for "${rawValue}"` : 'Recommended For You';

  applyFilters();
}

/* ── APPLY FILTERS ── */
function applyFilters() {
  let list = movies;

  // Genre filter
  if (currentGenre !== 'All') {
    list = list.filter(m => m.genre === currentGenre);
  }

  // Search filter (title, director, cast)
  if (currentSearch) {
    list = list.filter(m =>
      m.title.toLowerCase().includes(currentSearch)    ||
      m.director.toLowerCase().includes(currentSearch) ||
      m.cast.toLowerCase().includes(currentSearch)
    );
  }

  renderMovies(list);
}

/* ── OPEN MODAL ── */
function openModal(id) {
  const m = movies.find(x => x.id === id);
  if (!m) return;

  // Populate modal fields
  document.getElementById('modalPoster').textContent  = m.emoji;
  document.getElementById('modalTitle').textContent   = m.title;
  document.getElementById('modalRating').textContent  = `★ ${m.rating} / 10`;
  document.getElementById('modalDirector').textContent = `Director: ${m.director}`;
  document.getElementById('modalCast').textContent    = `Cast: ${m.cast}`;
  document.getElementById('modalPlot').textContent    = m.plot;

  // Tags
  const tagsEl = document.getElementById('modalTags');
  tagsEl.innerHTML = `
    <span class="tag">${m.genre}</span>
    <span class="tag">${m.year}</span>
    ${m.badge ? `<span class="tag" style="color:var(--accent); border-color:var(--accent)">${m.badge}</span>` : ''}
  `;

  // Similar movies
  const similar = (similarMap[id] || [])
    .map(sid => movies.find(x => x.id === sid))
    .filter(Boolean);

  document.getElementById('similarMovies').innerHTML = similar.map(s => `
    <div class="similar-card" onclick="openModal(${s.id})">
      <div style="font-size:1.8rem; margin-bottom:0.4rem">${s.emoji}</div>
      <div class="title">${s.title}</div>
      <div class="year">${s.year} · ★${s.rating}</div>
    </div>
  `).join('');

  // Show overlay
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ── CLOSE MODAL (click outside) ── */
function closeModal(e) {
  if (e.target === document.getElementById('modalOverlay')) {
    closeModalDirect();
  }
}

/* ── CLOSE MODAL (button / Escape) ── */
function closeModalDirect() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── EVENT LISTENERS ── */

// Search on Enter key
document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSearch();
});

// Close modal on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModalDirect();
});

/* ── INITIAL RENDER ── */
renderMovies(movies);
