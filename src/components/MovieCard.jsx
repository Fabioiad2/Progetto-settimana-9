const MovieCard = ({ onMovieSelect, movie }) => (
    <button className="movie-tile w-100" type="button" aria-label={movie.Title} aria-haspopup="dialog" onClick={() => onMovieSelect(movie.imdbID)}>
        {movie.Poster && movie.Poster !== 'N/A' && <img src={movie.Poster} alt="" loading="lazy" />}
    </button>
)
export default MovieCard
