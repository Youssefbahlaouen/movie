import { Component } from "react";
import Movies from "./components/movies";
import Genres from "./components/genres";
import Navbar from "./components/navbar";
import MovieDetails from "./components/movieDetails";

let url = "";
const genreUrl = "https://api.themoviedb.org/3/genre/movie/list";

const options = {
    method: "GET",
    headers: {
        accept: "application/json",
        Authorization:
            "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0YjM5YmJiZmU0MGY4NTI4M2JkODdjZTlkOGZkNWYxZCIsIm5iZiI6MTc2MTkwMTU3Mi4wMjEsInN1YiI6IjY5MDQ3YzA0Yzg5MDBkN2I0MDQ3MWQ4YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.nxPUIb9m8asyMsQ2FftrP9g7PhUi4npzUaZ1NX2Baqc",
    },
};

export default class App extends Component {
    state = {
        movies: [],
        genres: [],
        selectedGenre: { id: "", name: "" },
        moviesList: ["popular", "upcoming", "top_rated", "now_playing"],
        selectedList: "popular",
        selectedMovieId: null,
        error: {
            code: undefined,
            message: "",
        },
    };

    fetchMovies = async () => {
        if (this.state.selectedList) {
            url = `https://api.themoviedb.org/3/movie/${this.state.selectedList}`;
        } else if (this.state.selectedGenre.id) {
            url = `https://api.themoviedb.org/3/discover/movie?with_genres=${this.state.selectedGenre.id}`;
        }
        try {
            const response = await fetch(url, options);
            const data = await response.json();
            const allMovies = data.results;

            const movies = await Promise.all(
                allMovies.map(async (movie) => {
                    const response = await fetch(`https://api.themoviedb.org/3/movie/${movie.id}`, options);
                    const data = await response.json();
                    return data;
                })
            );

            console.log(movies);
            this.setState({ movies });
        } catch (error) {
            this.setState({ error });
        }
    };

    fetchGenresList = async () => {
        try {
            const response = await fetch(genreUrl, options);
            const data = await response.json();
            const genres = data.genres;
            this.setState({ genres });
        } catch (error) {
            this.setState({ error });
        }
    };

    handleSelectGenre = (genre) => {
        this.setState({ selectedGenre: genre, selectedList: "", selectedMovieId: null });
    };

    handleSelectList = (list) => {
        this.setState({ selectedList: list, selectedGenre: { id: "", name: "" }, selectedMovieId: null });
    };

    handleMovieClick = (movieId) => {
        console.log("handleMovieClick called with ID:", movieId);
        this.setState({ selectedMovieId: movieId }, () => {
            console.log("State updated, selectedMovieId:", this.state.selectedMovieId);
        });
    };

    handleBackToList = () => {
        this.setState({ selectedMovieId: null });
    };

    componentDidMount() {
        this.fetchMovies();
        this.fetchGenresList();
    }

    componentDidUpdate(prevProps, prevState) {
        const movieListChanged = this.state.selectedList !== prevState.selectedList;
        const genreChanged = this.state.selectedGenre !== prevState.selectedGenre;
        if (movieListChanged || genreChanged) {
            this.fetchMovies();
        }
    }

    render() {
        const { movies, genres, selectedGenre, moviesList, selectedList, selectedMovieId } = this.state;
        
        console.log("App render - selectedMovieId:", selectedMovieId);
        
        return (
            <>
                <header>
                    <Navbar moviesList={moviesList} 
                    selectedList={selectedList}
                     onSelectList={this.handleSelectList} />
                </header>
                <main className="container my-4">
                    {selectedMovieId ? (
                        <MovieDetails 
                            movieId={selectedMovieId} 
                            options={options}
                            onBack={this.handleBackToList}
                        />
                    ) : (
                        <div className="row">
                            <div className="col-md-4 col-lg-3 col-xl-2">
                                <Genres genres={genres} 
                                selectedGenre={selectedGenre} 
                                onSelect={this.handleSelectGenre} />
                            </div>
                            <div className="col-md-8 col-lg-9 col-xl-10">
                                <Movies 
                                    movies={movies} 
                                    selectedGenre={selectedGenre} 
                                    selectedList={selectedList}
                                    onMovieClick={this.handleMovieClick}
                                />
                            </div>
                        </div>
                    )}
                </main>
            </>
        );
    }
}