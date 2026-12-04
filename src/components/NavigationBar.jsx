import { FormControl, Nav, Navbar } from "react-bootstrap"
import { CiBellOn, CiUser } from "react-icons/ci"

const NavigationBar = ({ titleQuery, onSearchChange }) => {
  return (
    <Navbar id="home" expand="lg" className="catalog-nav px-3 py-2 gap-3">
      <Navbar.Brand href="#catalogo" className="m-0">
        <img
          className="d-block"
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix"
          width={74}
          height={20}
        />
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="catalog-navigation" aria-label="Apri o chiudi il menu" />
      <Navbar.Collapse id="catalog-navigation">
        <Nav className="me-auto small">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#link">Tv show</Nav.Link>
          <Nav.Link href="#catalogo">Movies</Nav.Link>
          <Nav.Link href="#link">Recently added</Nav.Link>
          <Nav.Link href="#link">My list</Nav.Link>
        </Nav>
        <Nav className="flex-row align-items-center gap-3 small">
          <FormControl
            className="catalog-search"
            size="sm"
            type="search"
            aria-label="Cerca per titolo"
            placeholder="Cerca per titolo"
            value={titleQuery}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <Nav.Link href="#link">Kids</Nav.Link>
          <Nav.Link href="#link" aria-label="Profilo"><CiUser aria-hidden="true" className="fs-5" /></Nav.Link>
          <Nav.Link href="#link" aria-label="Notifiche"><CiBellOn aria-hidden="true" className="fs-5" /></Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  )
}
export default NavigationBar
