import { Button, Col, FormControl, FormLabel, Row } from "react-bootstrap"

const RowFiltri = ({takeInputValue, obj,  }) => {
    return <>
        <Row>

            <Col sm={6} md={8}>
                <FormLabel className="w-100">
                    Cerca un libro
                    <FormControl  placeholder="Inserisci un titolo" value={obj.form.ricerca} name="ricerca" onChange={(e) => takeInputValue(e)}></FormControl>
                </FormLabel>
            </Col>
            <Col sm={6} md={4}>
               
            </Col>
        </Row>
       
    </>

}
export default RowFiltri