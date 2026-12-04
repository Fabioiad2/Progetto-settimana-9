import { Col, Row } from "react-bootstrap"
import MovieCard from "./MovieCard"

const MovieCategory = ({ categoryName, movies, onMovieSelect, reviews }) => {
    return <Row >
        <h4>{categoryName}</h4>
                {movies.length === 0 && <h4>Nessun film trovato</h4>}
                {movies.map(movie => (
                    <Col key={movie.imdbID} className="my-3" sm={12} md={6} lg={3} >
                        <MovieCard onMovieSelect={onMovieSelect} movie={movie} reviews={reviews} />
                    </Col>
                )
                )}
            </Row>
}
export default MovieCategory
