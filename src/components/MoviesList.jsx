export default function MoviesList(promps){

    const movies = promps.movies

    return(
        <ul>
            {movies.map((movie, index) => (
                <li key={index}>{movie.title} - {movie.genre}</li>
            ))}
        </ul>
    )
}