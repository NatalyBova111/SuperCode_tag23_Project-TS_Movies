import './style.css'
import { movies } from './movies.ts'; //  отдельный массив из movies.ts 

type Movie = {
  name: string;
  year: string;
  director: string;
  duration: string;
  genres: string[];
  rate: string;
};

const movieObjects: Movie[] = movies.map((m: [string, string, string, string, string[], string]) => ({
  name: m[0],
  year: m[1],
  director: m[2],
  duration: m[3],
  genres: m[4],
  rate: m[5],
}));

const input = document.getElementById("searchInput") as HTMLInputElement;
const searchBtn = document.getElementById("searchBtn") as HTMLButtonElement;
const yearUp = document.getElementById("yearUp") as HTMLButtonElement;
const yearDown = document.getElementById("yearDown") as HTMLButtonElement;
const bestRate = document.getElementById("bestRate") as HTMLButtonElement;
const moviesDiv = document.getElementById("movies")!;

function render(movies: Movie[]) {
  moviesDiv.innerHTML = "";
  if (movies.length === 0) {
    moviesDiv.innerHTML = "<p>No movies found.</p>";
    return;
  }
  movies.forEach(movie => {
    const div = document.createElement("div");
    div.className = "movie-card";
    div.innerHTML = `
      <h3>${movie.name}</h3>
      <div class="movie-year">${movie.year}</div>
      <div class="movie-director">${movie.director}</div>
      <div class="movie-duration">${movie.duration}</div>
      <div class="movie-genres">${movie.genres.join(', ')}</div>
      <div class="movie-rate">${movie.rate}</div>
    `;
    moviesDiv.appendChild(div);
  });
}

function searchMovies(query: string): Movie[] {
  const q = query.trim().toLowerCase();
  if (!q) return movieObjects;
  return movieObjects.filter(movie =>
    movie.name.toLowerCase().includes(q) ||
    movie.year.includes(q) ||
    movie.director.toLowerCase().includes(q)
  );
}

function sortByYearAsc(arr: Movie[]) {
  return arr.slice().sort((a, b) => Number(a.year) - Number(b.year));
}
function sortByYearDesc(arr: Movie[]) {
  return arr.slice().sort((a, b) => Number(b.year) - Number(a.year));
}
function sortByRateDesc(arr: Movie[]) {
  return arr.slice().sort((a, b) => Number(b.rate) - Number(a.rate));
}

// Search by typing + ENTER
input.addEventListener("keyup", e => {
  if (e.key === "Enter") {
    render(searchMovies(input.value));
  }
});
// Search by button
searchBtn.addEventListener("click", () => {
  render(searchMovies(input.value));
});
// YEAR UP button
yearUp.addEventListener("click", () => {
  input.value = "";
  render(sortByYearAsc(movieObjects));
});
// YEAR DOWN button
yearDown.addEventListener("click", () => {
  input.value = "";
  render(sortByYearDesc(movieObjects));
});
// BEST RATE button
bestRate.addEventListener("click", () => {
  input.value = "";
  render(sortByRateDesc(movieObjects));
});

// Initial render
render(movieObjects);
