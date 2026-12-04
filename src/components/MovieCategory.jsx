import { Alert, Col, Row } from "react-bootstrap"
import MovieCard from "./MovieCard"

const MovieCategory = ({ categoryName, movies, onMovieSelect, isLoading, error }) => (
    <section>
        <h2 className="h5 mb-2">{categoryName}</h2>
        {error ? <Alert variant="danger">{error}</Alert> : (
            <>
                {!isLoading && movies.length === 0 && <p className="text-body-secondary" role="status">Nessun film trovato</p>}
                <Row className="g-2">
                    {movies.map(movie => (
                        <Col key={movie.imdbID} sm={6} md={4} lg={2}>
                            <MovieCard movie={movie} onMovieSelect={onMovieSelect} />
                        </Col>
                    ))}
                </Row>
            </>
        )}
    </section>
)
export default MovieCategory
