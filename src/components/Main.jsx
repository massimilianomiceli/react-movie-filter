import { useState, useEffect } from "react"

import MoviesList from "./MoviesList"


export default function Main(){

    const moviesData = [
        { title: 'Inception', genre: 'Fantascienza' },
        { title: 'Il Padrino', genre: 'Thriller' },
        { title: 'Titanic', genre: 'Romantico' },
        { title: 'Batman', genre: 'Azione' },
        { title: 'Interstellar', genre: 'Fantascienza' },
        { title: 'Pulp Fiction', genre: 'Thriller' },
        ]
    
    const [filteredMovies, setFilteredMovies] = useState(moviesData)
    const [searchInput, setSearchInput] = useState({title: '', genre: ''})
    const [movies, setMovies] = useState(moviesData)
    const [formData, setFormData] = useState({title: '', genre: ''})
    
    
    const handleSubmit = (e) => {
        e.preventDefault()
        setMovies([
            ...movies,
            formData
        ])
        setFormData({ title: "", genre: "" })
    }

    const handleFormData = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    useEffect(() => {
        setFilteredMovies(movies.filter(movie =>
            movie.title.toLowerCase().includes(searchInput.title.toLowerCase()) &&
            movie.genre.toLowerCase().includes(searchInput.genre.toLowerCase())))
    }, [searchInput, movies])

    return(
        <>
        <form onSubmit={handleSubmit}>
            <h2>Add new movies</h2>
            <label htmlFor="title">Title: </label>
            <input
                id="title"
                type="text"
                value={formData.title}
                onChange={handleFormData}
                name="title"
            />
            <label htmlFor="genre">Genre: </label>
            <input
                id="genre"
                type="text"
                value={formData.genre}
                onChange={handleFormData}
                name="genre"
            />
            <button type="submit">add</button>
        </form>
        <nav>
            <h2>Filter</h2>
            <label htmlFor="filterTitle">Title: </label>
            <input
                id="filterTitle"
                type="text"
                value={searchInput.title}
                onChange={e => setSearchInput(prev => ({ ...prev, title: e.target.value }))}
                name="title"
            />
            <label htmlFor="filterGenre">Genre: </label>
            <select name="genre" id="filterGenre" onChange={e => setSearchInput(prev => ({ ...prev, genre: e.target.value }))}>
                <option value="">Show all genre</option>
                {[...new Set(movies.map(movie => movie.genre))].map((singleGenre) => (
                    <option key={singleGenre} value={singleGenre}>{singleGenre}</option>
                ))}
            </select>
        </nav>
        <MoviesList movies={filteredMovies} />
        </>
    )
}