import { useState } from 'react'
import MovieCard from './MovieCard'
import './App.css'

const API_KEY = '3db01d9ea1e2fc65bbb751688ebcd4d1'

function App() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState([])
  const [selected, setSelected] = useState(null)

  async function searchMovies() {
    const res = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
    const data = await res.json()
    setMovies(data.results)
  }

  return (
    <div className='app'>
      <h1>Movie Search</h1>

      <div className='search-box'>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search for a movie..."
        />
        <button onClick={searchMovies}>Search</button>
      </div>

      {selected && (
        <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', marginTop: '24px' }}>
          <button onClick={() => setSelected(null)}>← Back</button>
          <h2>{selected.title}</h2>
          <p>{selected.release_date?.slice(0, 4)}</p>
          <p>{selected.overview}</p>
        </div>
      )}

      {!selected && (
        <div className='movies'>
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} onClick={() => setSelected(movie)} />
          ))}
        </div>
      )}
    </div>
  )
}  

export default App