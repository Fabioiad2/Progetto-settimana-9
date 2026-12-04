import {Col, FormControl, FormLabel, Row } from "react-bootstrap"

const MovieSearchField = ({ titleQuery, onSearchChange }) => {
    return <>
        <Row>

            <Col sm={6} md={8}>
                <FormLabel className="w-100">
                    Cerca un film
                    <FormControl placeholder="Inserisci un titolo" value={titleQuery} name="titleQuery" onChange={onSearchChange} />
                </FormLabel>
            </Col>
            <Col sm={6} md={4}>
               
            </Col>
        </Row>
       
    </>

}
export default MovieSearchField
