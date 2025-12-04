import React, { Component } from "react";
import Movie from "./movie";

class Movies extends Component {
    render() {
        const { movies, selectedList, selectedGenre , onMovieClick } = this.props;
        return (
            <div className="row g-3">
                <h1>{selectedList.replace("_", " ").toUpperCase() || selectedGenre.name}</h1>
                {movies.map((movie) => (
                    <Movie key={movie.id} movie={movie} onMovieClick={onMovieClick} />
                ))}
            </div>
        );
    }
}

export default Movies;
