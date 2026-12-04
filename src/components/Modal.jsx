import { Alert, Button, Form, Modal, Spinner } from "react-bootstrap"

const ModalReview = ({
    showModal, IsModalOpen, isLoading, review,
    newReviewForm, newReview, newReviewError, takeReviewInputValue, deleteReview
})=>{
    return  <Modal show={showModal} onHide={() => IsModalOpen(false)}>
            {isLoading && <Spinner></Spinner>}
            <Modal.Header closeButton>
                <Modal.Title>Modal heading</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <h4>Recensioni</h4>
                {review.map(r => {
                    console.log(r)
                    return <div key={r._id}>
                        <h4>{r.comment}</h4>
                        <p>{r.rate}</p>
                        <p>{r.author}</p>
                        <Button onClick={()=>deleteReview(r)}>Elimina</Button>
                        <hr />
                    </div>
                })}
                <Form onSubmit={newReview}>
                    <h4>Scrivi una recensione</h4>
                    <Form.Group className="mb-3" controlId="reviewComment">
                        <Form.Label>Commento</Form.Label>
                        <Form.Control as="textarea" name="comment" value={newReviewForm.comment}
                            onChange={takeReviewInputValue} disabled={isLoading} required />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="reviewRate">
                        <Form.Label>Voto da 1 a 5</Form.Label>
                        <Form.Control type="number" name="rate" min={1} max={5} step={1} value={newReviewForm.rate}
                            onChange={takeReviewInputValue} disabled={isLoading} required />
                    </Form.Group>
                    {newReviewError && <Alert variant="danger">{newReviewError}</Alert>}
                    <Button type="submit" disabled={isLoading}>Invia recensione</Button>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={() => IsModalOpen(false)}>
                    Close
                </Button>

            </Modal.Footer>
        </Modal>
}

export default ModalReview
