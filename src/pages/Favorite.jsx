import '../css/Favorite.css'
import { useMovieContext } from '../context/MovieContext'
import MovieCard from '../components/MovieCard'

function Favorite() {
    const {favorites} = useMovieContext();

    if (favorites.length > 0) {
        return (
            <section className='favorites' aria-labelledby="favorites-title">
                <header className="favorites-header">
                    <div>
                        <p className="favorites-eyebrow">YOUR COLLECTION</p>
                        <h1 id="favorites-title">Favorite movies</h1>
                        <p className="favorites-description">The films you want to keep close.</p>
                    </div>
                    <span className="favorites-count">
                        {favorites.length} {favorites.length === 1 ? 'movie' : 'movies'}
                    </span>
                </header>
                <div className="movies-grid">
                    {favorites.map((movie) => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            </section>
        )
    }

    return (
        <div className="fav-empty">
            <div className="empty-icon" aria-hidden="true">♥</div>
            <p className="favorites-eyebrow">YOUR COLLECTION</p>
            <h2>No favorites yet</h2>
            <p>Save a movie you love and it’ll be waiting here.</p>
        </div>
    )
}

export default Favorite
