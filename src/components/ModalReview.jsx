import { Alert, Button, Form, Modal, Spinner } from "react-bootstrap"

const ModalReview = ({
    isReviewModalOpen, onClose, isLoading, reviews,
    reviewDraft, onReviewSubmit, reviewSubmitError, onReviewFieldChange, onReviewDelete
})=>{
    return  <Modal show={isReviewModalOpen} onHide={onClose}>
            {isLoading && <Spinner></Spinner>}
            <Modal.Header closeButton>
                <Modal.Title>Recensioni del film</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <h4>Recensioni</h4>
                {reviews.map(review => {
                    console.log(review)
                    return <div key={review._id}>
                        <h4>{review.comment}</h4>
                        <p>{review.rate}</p>
                        <p>{review.author}</p>
                        <Button onClick={() => onReviewDelete(review)}>Elimina</Button>
                        <hr />
                    </div>
                })}
                <Form onSubmit={onReviewSubmit}>
                    <h4>Scrivi una recensione</h4>
                    <Form.Group className="mb-3" controlId="reviewComment">
                        <Form.Label>Commento</Form.Label>
                        <Form.Control as="textarea" name="comment" value={reviewDraft.comment}
                            onChange={onReviewFieldChange} disabled={isLoading} required />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="reviewRating">
                        <Form.Label>Voto da 1 a 5</Form.Label>
                        <Form.Control type="number" name="rate" min={1} max={5} step={1} value={reviewDraft.rate}
                            onChange={onReviewFieldChange} disabled={isLoading} required />
                    </Form.Group>
                    {reviewSubmitError && <Alert variant="danger">{reviewSubmitError}</Alert>}
                    <Button type="submit" disabled={isLoading}>Invia recensione</Button>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>
                    Chiudi
                </Button>

            </Modal.Footer>
        </Modal>
}

export default ModalReview
