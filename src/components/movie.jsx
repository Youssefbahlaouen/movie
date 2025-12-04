import React, { Component } from "react";



    class Movie extends Component {
    handleClick = () => {
        const { movie, onMovieClick } = this.props;
        console.log("Movie clicked:", movie.id);
        if (onMovieClick) {
            onMovieClick(movie.id);
        }
    };
    render() {
        const { title, overview, poster_path, original_title, release_date } = this.props.movie;
        return (
            <div className="col-md-6 col-lg-4 col-xl-3">
                <div className="card" style={{ cursor: "pointer" }} onClick={this.handleClick}>
                    <img src={`https://image.tmdb.org/t/p/w500${poster_path}`} alt={original_title} className="card-img-top" />
                    <div className="card-body">
                        <h3 className="card-title">{title || original_title}</h3>
                        <p className="text-muted">{release_date}</p>
                        <p className="card-text">{overview.slice(0, 100)}...</p>
                    </div>
                </div>
            </div>
        );
    }
}

export default Movie;
