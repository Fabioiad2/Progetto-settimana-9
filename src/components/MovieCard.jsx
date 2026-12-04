import { Button, Card, CardBody, CardText, CardTitle, Col, Modal, Spinner } from "react-bootstrap"

const MovieCard = ({ onMovieSelect, reviews, movie }) => {
    return <Card className={reviews[0]?.elementId == movie.imdbID ? 'cardFocus' : ''} onClick={() => onMovieSelect(movie.imdbID)} style={{ width: '18rem' }}>
                    <Card.Img variant="top" src={movie.img} />
                    <CardBody className="p-4">
                      <img className="img-fluid" src={movie.Poster} alt="" srcSet="" />
                    </CardBody>
                </Card>
    
}
export default MovieCard
