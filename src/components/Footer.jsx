import { Col, Row } from 'react-bootstrap'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

const currentYear = new Date().getFullYear()
const socialLinks = [
    { name: 'Facebook', href: 'https://www.facebook.com/netflix', Icon: FaFacebookF },
    { name: 'Instagram', href: 'https://www.instagram.com/netflix/', Icon: FaInstagram },
    { name: 'Twitter (X)', href: 'https://x.com/netflix', Icon: FaTwitter },
    { name: 'YouTube', href: 'https://www.youtube.com/Netflix', Icon: FaYoutube },
]

const footerSections = [
    { title: 'Esplora', links: [['Catalogo', '#catalogo'], ['Categorie', '#catalog-category']] },
    { title: 'Dati dei film', links: [['OMDb', 'https://www.omdbapi.com/'], ['IMDb', 'https://www.imdb.com/']] },
    { title: 'Progetto', links: [['Codice sorgente', 'https://github.com/Fabioiad2/Progetto-settimana-9']] },
    { title: 'Formazione', links: [['EPICODE', 'https://epicode.com/it/']] },
]

const Footer = () => (
    <footer className="catalog-footer w-100 mx-auto mt-4 px-3 pt-4 pb-3 small text-body-secondary">
        <nav className="d-flex align-items-center gap-2 mb-3" aria-label="Netflix sui social">
            {socialLinks.map(({ name, href, Icon }) => (
                <a key={name} href={href} aria-label={name} className="d-inline-flex link-secondary fs-5 p-1">
                    <Icon aria-hidden="true" focusable="false" />
                </a>
            ))}
        </nav>
        <nav aria-label="Link del footer" className="mb-3">
            <Row className="g-3">
                {footerSections.map(({ title, links }) => (
                    <Col key={title} xs={6} md={3}>
                        <p className="fw-semibold mb-1">{title}</p>
                        <ul className="list-unstyled mb-0">
                            {links.map(([label, href]) => (
                                <li key={href}><a className="link-secondary" href={href}>{label}</a></li>
                            ))}
                        </ul>
                    </Col>
                ))}
            </Row>
        </nav>
        <a className="btn btn-sm btn-outline-secondary mb-2" href="#home">Torna all’inizio</a>
        <p className="mb-0">© {currentYear} EpiMovies · EPICODE</p>
    </footer>
)
export default Footer
