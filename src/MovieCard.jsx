const IMG_BASE = 'https://image.tmdb.org/t/p/w500'

function MovieCard({ movie, onClick }) {
  return (
    <div className="movie-card" onClick={onClick}>
      {movie.poster_path
        ? <img src={`${IMG_BASE}${movie.poster_path}`} alt={movie.title} />
        : <div className="no-results">No image</div>
      }
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.slice(0, 4)}</p>
      </div>
    </div>
  )
}

export default MovieCard