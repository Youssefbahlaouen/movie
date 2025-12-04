import React, { Component } from "react";

class MovieDetails extends Component {
    state = {
        movie: null,
        loading: true,
        error: null,
    };

    componentDidMount() {
        this.fetchMovieDetails();
    }

    fetchMovieDetails = async () => {
        const { movieId, options } = this.props;
        try {
            const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?append_to_response=credits,videos`, options);
            const movie = await response.json();
            this.setState({ movie, loading: false });
        } catch (error) {
            this.setState({ error, loading: false });
        }
    };

    render() {
        const { movie, loading, error } = this.state;
        const { onBack } = this.props;

        if (loading) {
            return (
                <div className="text-center py-5">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            );
        }

        if (error || !movie) {
            return (
                <div className="alert alert-danger" role="alert">
                    Error loading movie details. Please try again.
                </div>
            );
        }

        const {
            title,
            overview,
            poster_path,
            backdrop_path,
            release_date,
            runtime,
            vote_average,
            genres,
            credits,
            videos,
            budget,
            revenue,
        } = movie;

        const trailer = videos?.results?.find((v) => v.type === "Trailer" && v.site === "YouTube");
        const cast = credits?.cast?.slice(0, 10) || [];

        return (
            <div>
                <button className="btn btn-primary mb-3" onClick={onBack}>
                    ← Back to Movies
                </button>

                {/* {backdrop_path && (
                    <div className="position-relative mb-4">
                        <img
                            src={`https://image.tmdb.org/t/p/original${backdrop_path}`}
                            alt={title}
                            className="w-100"
                            style={{ maxHeight: "400px", objectFit: "cover" }}
                        />
                        <div className="position-absolute bottom-0 start-0 w-100 p-3 bg-dark bg-opacity-75 text-white">
                            <h1>{title}</h1>
                        </div>
                    </div>
                )} */}

                <div className="row">
                    <div className="col-md-4">
                        {poster_path && (
                            <img
                                src={`https://image.tmdb.org/t/p/w500${poster_path}`}
                                alt={title}
                                className="img-fluid rounded shadow"
                            />
                        )}
                    </div>

                    <div className="col-md-8">
                        <div className="mb-4">
                            <h2>{title}</h2>
                            <div className="mb-3">
                                <span className="badge bg-warning text-dark me-2">
                                    ⭐ {vote_average?.toFixed(1)}
                                </span>
                                <span className="text-muted me-2">{release_date}</span>
                                {runtime && <span className="text-muted">{runtime} min</span>}
                            </div>

                            {genres && genres.length > 0 && (
                                <div className="mb-3">
                                    {genres.map((genre) => (
                                        <span key={genre.id} className="badge bg-secondary me-2">
                                            {genre.name}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <h5>Overview</h5>
                            <p>{overview || "No overview available."}</p>

                            {(budget > 0 || revenue > 0) && (
                                <div className="mb-3">
                                    <h5>Box Office</h5>
                                    {budget > 0 && (
                                        <p className="mb-1">
                                            <strong>Budget:</strong> ${(budget / 1000000).toFixed(1)}M
                                        </p>
                                    )}
                                    {revenue > 0 && (
                                        <p className="mb-1">
                                            <strong>Revenue:</strong> ${(revenue / 1000000).toFixed(1)}M
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                        {trailer && (
                            <div className="mb-4">
                                <h5>Trailer</h5>
                                <div className="ratio ratio-16x9">
                                    <iframe
                                        src={`https://www.youtube.com/embed/${trailer.key}`}
                                        title={trailer.name}
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            </div>
                        )}

                        {cast.length > 0 && (
                            <div>
                                <h5>Cast</h5>
                                <div className="row g-2">
                                    {cast.map((actor) => (
                                        <div key={actor.id} className="col-6 col-md-4 col-lg-3">
                                            <div className="card">
                                                {actor.profile_path && (
                                                    <img
                                                        src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`}
                                                        alt={actor.name}
                                                        className="card-img-top"
                                                    />
                                                )}
                                                <div className="card-body p-2">
                                                    <p className="card-text mb-0 small">
                                                        <strong>{actor.name}</strong>
                                                    </p>
                                                    <p className="card-text small text-muted">{actor.character}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }
}

export default MovieDetails;