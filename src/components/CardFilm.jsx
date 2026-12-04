import { Button, Card, CardBody, CardText, CardTitle, Col, Modal, Spinner } from "react-bootstrap"

const CardFilm = ({selectBook, review,obj}) => {
    return <Card className={review[0]?.elementId == obj.imdbID ? 'cardFocus' : ''} onClick={() => selectBook(obj.imdbID)} style={{ width: '18rem' }}>
                    <Card.Img variant="top" src={obj.img} />
                    <CardBody className="p-4">
                      <img className="img-fluid" src={obj.Poster} alt="" srcSet="" />
                    </CardBody>
                </Card>
    
}
export default CardFilm