import { Alert, Badge, Button, Form, ListGroup, Modal, Spinner } from "react-bootstrap"
import { CiTrash } from "react-icons/ci"

const ModalReview = ({
    isReviewModalOpen, onClose, isLoading, reviews,
    reviewDraft, onReviewSubmit, reviewSubmitError, onReviewFieldChange, onReviewDelete
}) => (
    <Modal show={isReviewModalOpen} onHide={onClose} centered scrollable
        data-bs-theme="light" className="text-body" aria-labelledby="movie-comments-title">
        <Modal.Header closeButton closeLabel="Chiudi">
            <Modal.Title as="h2" id="movie-comments-title" className="fs-5">Recensioni del film</Modal.Title>
        </Modal.Header>

        <Modal.Body className="py-4">
            {isLoading && <div role="status" className="text-center mb-3">
                <Spinner animation="border" size="sm" variant="primary" aria-hidden="true" />
                <span className="visually-hidden">Caricamento recensioni</span>
            </div>}

            <ListGroup as="ul" className="mb-3">
                {reviews.map(review => (
                    <ListGroup.Item as="li" key={review._id} className="d-flex align-items-center gap-3">
                        <Badge pill bg="info" className="review-score" aria-label={`${review.rate} su 5`}>{review.rate}</Badge>
                        <span className="flex-grow-1 text-break">
                            {review.comment}
                            {review.author && <span className="visually-hidden"> di {review.author}</span>}
                        </span>
                        <Button type="button" variant="link" size="sm" className="text-danger p-1"
                            aria-label="Elimina recensione" title="Elimina recensione" disabled={isLoading}
                            onClick={() => onReviewDelete(review)}>
                            <CiTrash size={18} aria-hidden="true" />
                        </Button>
                    </ListGroup.Item>
                ))}
            </ListGroup>

            <Form onSubmit={onReviewSubmit} className="text-center">
                <fieldset className="mb-3" disabled={isLoading}>
                    <legend className="fs-6 fw-semibold mb-3">Aggiungi una recensione</legend>
                    <div className="d-flex flex-wrap justify-content-center gap-2">
                        {[1, 2, 3, 4, 5].map(rating => (
                            <Form.Check className="mb-0" type="radio" key={rating} id={`review-rating-${rating}`}
                                name="rate" value={rating} label={rating} checked={reviewDraft.rate === String(rating)}
                                onChange={onReviewFieldChange} required />
                        ))}
                    </div>
                </fieldset>
                <Form.Control className="mb-3" as="textarea" rows={1} name="comment"
                    aria-label="Commento" placeholder="Scrivi il tuo commento" value={reviewDraft.comment}
                    onChange={onReviewFieldChange} disabled={isLoading} required />
                {reviewSubmitError && <Alert variant="danger">{reviewSubmitError}</Alert>}
                <Button type="submit" disabled={isLoading}>Invia</Button>
            </Form>
        </Modal.Body>
    </Modal>
)

export default ModalReview
