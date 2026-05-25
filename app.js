async function fetchMovies(value) {
  const searchValue = value || "superman";
  const response = await fetch(
    `https://www.omdbapi.com/?s=${searchValue}&apikey=a26683c6`,
  );
  const data = await response.json();
  const movies = data.Search || [];
  return movies;
}
async function renderMovies(value) {
  const moviesList = document.querySelector(".movies__list");

  moviesList.innerHTML = `<i class="fa-solid fa-spinner movies__list__spinner"></i>`;

  let movies = await fetchMovies(value);

  const movieslistHTML = movies
    .slice(0, 6)
    .map(
      (movie) =>
        `<div class="movie">
                        <figure class="movie__image--wrapper">
                            <img src="${movie.Poster}" alt="" class="movie__image">
                            <h3 class="movie__info--title">${movie.Title}</h3>
                            <div class="movie__info--list">
                                <div class="movie__info movie__info1">
                                    <i class="fa-solid fa-clock movie__info--icon"></i>
                                    <p class="movie__info--text"> ${movie.Year}</p>
                                </div>
                                <div class="movie__info movie__info2">
                                    <i class="fa-solid fa-star movie__info-icon"></i>
                                    <p class="movie__info--text"> ${movie.Type}</p>
                                </div>
                                <div class="movie__info movie__info3">
                                    <i class="fa-solid fa-earth-americas  movie__info-icon"></i>
                                    <p class="movie__info--text"> ${movie.imdbID}</p>
                                </div>
                            </div>
                        </figure>
                        <h4 class="movie__title">${movie.Title}</h4>
                    </div>`,
    )
    .join("");
  moviesList.innerHTML = movieslistHTML;
  
}
renderMovies();

const searchInput = document.querySelector(".movie__input");
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    renderMovies(searchInput.value);
  }
});
