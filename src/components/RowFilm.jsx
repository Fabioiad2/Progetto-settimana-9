import { Col, Row } from "react-bootstrap"
import CardFilm from "./CardFilm"

const RowFilm = ({categoryName,categoryFilm,selectBook, showModal,isLoading,review})=>{
    return <Row >
        <h4>{categoryName}</h4>
                {/* <p className="my-4">{categoryFilm.length}Libri</p> */}
                {categoryFilm.length <= 0 && <h4>Non ci sono Libri</h4>}
                {categoryFilm.map(d => (
                    <Col key={d.imdbID} className="my-3" sm={12} md={6} lg={3} >
                        <CardFilm selectBook={()=>selectBook(d.imdbID)} obj={d}  showModal={showModal} isLoading={isLoading} review={review}/>
                    </Col>
                )
                )}
            </Row>
}
export default RowFilm